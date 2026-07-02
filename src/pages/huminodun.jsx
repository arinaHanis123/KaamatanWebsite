import { useState, useRef, useCallback, useImperativeHandle, forwardRef, Suspense, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, useGLTF, Html } from '@react-three/drei'
import mipulos from '../assets/mipulos.jpg'
import PageLayout from '../components/PageLayout'
import '../App.css'

// ---------------------------------------------------------
// WRESTLER MODEL
// Swap the path below for your "two arms hold together" GLTF.
// Put the file in /public/models/wrestler.glb and it'll load.
// If you don't have a model yet, a placeholder box is rendered
// so the game still works end-to-end.
// ---------------------------------------------------------
// Tune these to match how far a "win" tilts the arm and how quickly
// the rival resists back.
const MAX_TILT = 1.5 // radians (~52deg) at full push = you win
const MIN_TILT = -0.9 // radians the other way = rival wins
const TILT_PER_CLICK = 0.09 // radians gained per click
const RESISTANCE_PER_SEC = 0.16 // radians/sec the rival pushes back, every frame
const RESISTANCE_RAMP = 0.1 // extra resistance/sec added as you get closer to winning (makes the last stretch harder)

// ---------------------------------------------------------
// TIMING / SCORE PENALTIES
// The tilt mechanic above is unaffected by any of this — every
// click still advances the arm by TILT_PER_CLICK. These constants
// only control how SCORE reacts to slow or missing clicks, so
// stalling can't just "bank" points and coast.
// ---------------------------------------------------------
const LATE_THRESHOLD_MS = 500 // gap since your last click before this click counts as "late"
const LATE_PENALTY_BASE = 3 // minimum points lost on a late click
const LATE_PENALTY_PER_100MS = 1 // extra point lost per 100ms beyond the threshold
const IDLE_DRAIN_DELAY_MS = 600 // grace period with no click before drain kicks in
// Drain fires as calm, whole-number "ticks" on an interval rather than a
// per-frame fraction — a per-frame drain reads as the score flickering
// wildly (60 tiny updates/sec). One clean number dropping every so often
// reads as a deliberate penalty instead.
const IDLE_DRAIN_TICK_MS = 300 // how often a drain tick can fire while idling
const IDLE_DRAIN_PER_TICK = 1 // whole points lost per tick

// ---------------------------------------------------------
// ELBOW / PIVOT POINT
// This is the point the arm rotates around. It should sit at the
// elbow (or wherever your clasped hands/forearm hinge is), IN YOUR
// MODEL'S OWN COORDINATES. Open the model in Blender and read off
// the vertex position at that joint. Leave as [0, 0, 0] if your
// model's own origin is already at the elbow.
const ELBOW_OFFSET = [0, 0, 0]

// ---------------------------------------------------------
// ROTATION AXIS
// 'x' matched your model correctly — leave this as is. The thing to
// tune is ELBOW_OFFSET above: that's the pivot point the rotation
// happens around.
const ROTATION_AXIS = 'x'

const WrestlerModel = forwardRef(function WrestlerModel(
  { onHit, onLateHit, onIdleDrain, onResult, active },
  ref
) {
  const group = useRef()
  const tilt = useRef(0) // current rotation on ROTATION_AXIS. 0 = center, MAX = you win, MIN = rival wins
  const settled = useRef(false) // true while a round has ended and we're waiting to reset
  const activeRef = useRef(active)
  activeRef.current = active

  // Wall-clock time (ms) of the last click, used purely for scoring
  // timing — never touches tilt. null means "hasn't started yet".
  const lastActionAt = useRef(null)
  // Wall-clock time (ms) the last idle-drain tick fired, so drain ticks
  // stay spaced out instead of firing every single frame.
  const lastDrainTickAt = useRef(null)

  // Try to load a real model; fall back to a placeholder if missing.
  let gltf = null
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    gltf = useGLTF('/wrestler.glb')
  } catch (e) {
    gltf = null
  }

  useImperativeHandle(ref, () => ({
    reset() {
      tilt.current = 0
      settled.current = false
      lastActionAt.current = null
      lastDrainTickAt.current = null
    },
    // Lets a UI button trigger the exact same push as clicking the model.
    push() {
      if (!activeRef.current || settled.current) return

      const now = performance.now()
      const gap = lastActionAt.current === null ? 0 : now - lastActionAt.current
      lastActionAt.current = now // clicking always resets the idle clock
      lastDrainTickAt.current = null // and clears any pending drain tick

      // Tilt always advances the same amount — timing only affects score.
      tilt.current = Math.min(tilt.current + TILT_PER_CLICK, MAX_TILT)

      const point = [0, ELBOW_OFFSET[1] + 0.4, 0]

      if (gap > LATE_THRESHOLD_MS) {
        const overage = gap - LATE_THRESHOLD_MS
        const penalty = LATE_PENALTY_BASE + Math.floor(overage / 100) * LATE_PENALTY_PER_100MS
        onLateHit(point, penalty)
      } else {
        onHit(point)
      }

      // Win immediately if the player reaches the max tilt.
      if (tilt.current >= MAX_TILT) {
        tilt.current = MAX_TILT
        settled.current = true
        onResult?.('win')
      }
    },
  }))

  useFrame((state, delta) => {
    if (active && !settled.current) {
      // Start (or keep running) the idle clock independently of tilt.
      if (lastActionAt.current === null) {
        lastActionAt.current = performance.now()
      }
      const now = performance.now()
      const idleMs = now - lastActionAt.current
      if (idleMs > IDLE_DRAIN_DELAY_MS) {
        if (lastDrainTickAt.current === null || now - lastDrainTickAt.current >= IDLE_DRAIN_TICK_MS) {
          lastDrainTickAt.current = now
          onIdleDrain?.(IDLE_DRAIN_PER_TICK)
        }
      }

      const progress = tilt.current / MAX_TILT

      const resistance =
        RESISTANCE_PER_SEC +
        RESISTANCE_RAMP * Math.max(progress, 0)

      // Rival pushes back
      tilt.current -= resistance * delta

      // Clamp so it never goes outside the allowed range
      tilt.current = Math.max(
        MIN_TILT,
        Math.min(MAX_TILT, tilt.current)
      )

      // Only need to check for losing now.
      if (tilt.current <= MIN_TILT) {
        settled.current = true
        onResult?.('lose')
      }
    }

    if (group.current) {
      group.current.rotation[ROTATION_AXIS] = tilt.current
    }
  })
  return (
    // Outer group sits at the elbow and is the one we rotate.
    // NOTE: no onClick here on purpose — as this group rotates with the
    // tilt, a raycast-based click target drifts out from under the
    // cursor and clicks stop registering near the end of a match.
    // Clicks are instead captured at the canvas-container level (see
    // the wrapping <div onClick={handlePush}> in Hum below) and routed
    // through the push() imperative method, which always works
    // regardless of the model's current rotation.
    <group ref={group} position={ELBOW_OFFSET}>
      {/* Inner group shifts the model back so the elbow lines up
          with this group's origin — the model itself never moves,
          only the outer group's rotation changes. */}
      <group position={[-ELBOW_OFFSET[0], -ELBOW_OFFSET[1], -ELBOW_OFFSET[2]]}>
        {gltf?.scene ? (
          <primitive object={gltf.scene} scale={2}  />
        ) : (
          <mesh castShadow position={[0, ELBOW_OFFSET[1], 0]}>
            <boxGeometry args={[1.4, 2, 1]} />
            <meshStandardMaterial color="#d97706" />
          </mesh>
        )}
      </group>
    </group>
  )
})

// ---------------------------------------------------------
// FLOATING DAMAGE / PENALTY NUMBERS
// kind: 'gain' (yellow, +N) or 'penalty' (red, -N)
// ---------------------------------------------------------
function DamagePopup({ id, position, value, kind = 'gain', onDone }) {
  const ref = useRef()
  const life = useRef(0)

  useFrame((state, delta) => {
    life.current += delta
    if (ref.current) {
      ref.current.style.transform = `translateY(${-life.current * 40}px)`
      ref.current.style.opacity = String(Math.max(1 - life.current, 0))
    }
    if (life.current > 1) onDone(id)
  })

  const isPenalty = kind === 'penalty'

  return (
    <Html position={position} center distanceFactor={8}>
      <div
        ref={ref}
        style={{
          color: isPenalty ? '#f87171' : '#facc15',
          fontWeight: 800,
          fontSize: '1.25rem',
          textShadow: '0 2px 4px rgba(0,0,0,0.6)',
          pointerEvents: 'none',
          userSelect: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        {isPenalty ? `-${value}` : `+${value}`}
      </div>
    </Html>
  )
}

// ---------------------------------------------------------
// MAIN GAME (canvas contents)
// ---------------------------------------------------------
function WrestlingClickerScene({ onScore, onPenalty, comboRef, onResult, wrestlerRef, active }) {
  const [popups, setPopups] = useState([])
  const nextId = useRef(0)

  const handleHit = useCallback(
    (point) => {
      comboRef.current += 1
      const damage = 1 + Math.floor(comboRef.current / 10)
      onScore(damage)

      const id = nextId.current++
      setPopups((p) => [...p, { id, position: point, value: damage, kind: 'gain' }])
    },
    [onScore, comboRef]
  )

  // A click that came in too slow: penalize instead of reward, and the
  // combo is blown — it resumes from zero on the next good click.
  const handleLateHit = useCallback(
    (point, amount) => {
      comboRef.current = 0
      onPenalty(amount)

      const id = nextId.current++
      setPopups((p) => [...p, { id, position: point, value: amount, kind: 'penalty' }])
    },
    [onPenalty, comboRef]
  )

  // Continuous bleed while the player just isn't clicking at all.
  // No popup spam here — the score ticking down is feedback enough.
  const handleIdleDrain = useCallback(
    (amount) => {
      onPenalty(amount)
    },
    [onPenalty]
  )

  const removePopup = useCallback((id) => {
    setPopups((p) => p.filter((pop) => pop.id !== id))
  }, [])

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 2]} intensity={1.2} castShadow />
      <Suspense fallback={null}>
        <WrestlerModel
          ref={wrestlerRef}
          onHit={handleHit}
          onLateHit={handleLateHit}
          onIdleDrain={handleIdleDrain}
          onResult={onResult}
          active={active}
        />
      </Suspense>
      {popups.map((p) => (
        <DamagePopup key={p.id} {...p} onDone={removePopup} />
      ))}

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableRotate={false}
      />
    </>
  )
}

// ---------------------------------------------------------
// PAGE
// ---------------------------------------------------------
const COUNTDOWN_STEPS = [3, 2, 1, 'GO']
const COUNTDOWN_STEP_MS = 700

export default function Hum() {
  const [showGame, setShowGame] = useState(false)
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [result, setResult] = useState(null) // null | 'win' | 'lose'
  const [phase, setPhase] = useState('idle') // 'idle' | 'countdown' | 'playing'
  const [countdownLabel, setCountdownLabel] = useState(COUNTDOWN_STEPS[0])
  const comboRef = useRef(0)
  const comboTimeout = useRef(null)
  const countdownTimers = useRef([])
  const wrestlerRef = useRef(null)

  const clearCountdownTimers = () => {
    countdownTimers.current.forEach(clearTimeout)
    countdownTimers.current = []
  }

  const runCountdown = useCallback(() => {
    clearCountdownTimers()
    setPhase('countdown')
    COUNTDOWN_STEPS.forEach((label, i) => {
      const t = setTimeout(() => setCountdownLabel(label), i * COUNTDOWN_STEP_MS)
      countdownTimers.current.push(t)
    })
    const finish = setTimeout(() => setPhase('playing'), COUNTDOWN_STEPS.length * COUNTDOWN_STEP_MS)
    countdownTimers.current.push(finish)
  }, [])

  useEffect(() => () => clearCountdownTimers(), [])

  const handleScore = useCallback((amount) => {
    setScore((s) => s + amount)
    setCombo(comboRef.current)

    clearTimeout(comboTimeout.current)
    comboTimeout.current = setTimeout(() => {
      comboRef.current = 0
      setCombo(0)
    }, 1500)
  }, [])

  // Shared by late-click penalties and continuous idle drain: knock
  // score down (never below 0) and kill the combo immediately, so
  // waiting can no longer just "keep adding up" for free.
  const handlePenalty = useCallback((amount) => {
    comboRef.current = 0
    setCombo(0)
    clearTimeout(comboTimeout.current)
    setScore((s) => Math.max(0, s - amount))
  }, [])

  const handleResult = useCallback((outcome) => {
    setResult(outcome)
  }, [])

  const startMatch = useCallback(() => {
    setShowGame(true)
    setResult(null)
    setScore(0)
    setCombo(0)
    comboRef.current = 0
    setCountdownLabel(COUNTDOWN_STEPS[0])
    wrestlerRef.current?.reset()
    runCountdown()
  }, [runCountdown])

  const handleRematch = useCallback(() => {
    setResult(null)
    setScore(0)
    setCombo(0)
    comboRef.current = 0
    wrestlerRef.current?.reset()
    runCountdown()
  }, [runCountdown])

  const handlePush = useCallback(() => {
    wrestlerRef.current?.push()
  }, [])

  return (
    <PageLayout>
      <section className="site-section">
        <div className="site-container max-w-7xl">

          {!showGame ? (

            /* ============ LANDING VIEW ============ */
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-14 lg:gap-20">

              {/* IMAGE */}
              <div className="relative flex justify-center order-2 lg:order-1">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-200/60 to-amber-200/60 blur-2xl -z-10" />
                <img
                  src={mipulos}
                  alt="Mipulos"
                  className="w-full max-w-[560px] rounded-3xl shadow-2xl ring-1 ring-black/5 object-cover"
                />
              </div>

              {/* CONTENT */}
              <div className="space-y-7 order-1 lg:order-2">

                <span className="site-eyebrow">
                  Traditional Kaamatan Sport
                </span>

                <h1 className="site-heading mt-3 text-6xl sm:text-7xl">
                  Mipulos
                </h1>

                <p className="site-subtext">
                  Mipulos is a traditional Sabahan arm-wrestling game played during
                  the Kaamatan harvest festival. Two people face each other, lock hands,
                  and try to force the other&apos;s arm down. It is a lighthearted community
                  activity enjoyed by festival-goers of all ages.
                </p>

                <p className="site-subtext">
                  It is usually held outdoors alongside other traditional games like
                  tug-of-war (Migayat Lukug) and blowpipe shooting (Monopuk), adding to
                  the fun and communal atmosphere of the celebration.
                </p>

                <div className="info-content-box mt-4">
                  <h3 className="text-base">Why it matters</h3>
                  <p className="mt-2">
                    Games like Mipulos bring people together during Kaamatan, reinforcing
                    community bonds and keeping traditional pastimes alive for younger generations.
                  </p>
                </div>

                <div className="alert alert-info mt-4 bg-emerald-50 text-emerald-900">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="h-6 w-6 shrink-0 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span>Click fast and steady during the match. Slow clicks cost points!</span>
                </div>

                <button
                  type="button"
                  className="btn-primary-gradient mt-6 text-lg"
                  onClick={startMatch}
                >
                  Try the Interactive Match →
                </button>

              </div>

            </div>

          ) : (

            /* ============ GAME VIEW ============ */
            <div className="w-full flex flex-col items-center gap-6">

              <div className="text-center max-w-xl">
                <h2 className="text-3xl font-black text-[#3B4A2F] mb-2">Arm Wrestling Match</h2>
                <p className="text-sm text-gray-500">
                  Click <kbd className="kbd kbd-sm">PUSH</kbd> or the arm fast and steady. Slow clicks cost points.
                </p>
              </div>

              <div className="flex w-full max-w-md flex-col gap-2">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Match intensity</span>
                  <span>{Math.min(score, 50)}/50</span>
                </div>
                <progress className="progress progress-success w-full" value={Math.min(score, 50)} max="50" />
              </div>

              <div className="flex items-center gap-6">
                <div className="stats shadow-lg rounded-2xl overflow-hidden">
                  <div className="stat bg-white">
                    <div className="stat-title text-xs uppercase tracking-wide">Score</div>
                    <div className="stat-value text-emerald-600">{score}</div>
                  </div>
                  <div className="stat bg-white">
                    <div className="stat-title text-xs uppercase tracking-wide">Combo</div>
                    <div className="stat-value text-amber-500">{combo}</div>
                  </div>
                </div>
                <button
                  className="btn btn-ghost rounded-full"
                  onClick={() => { clearCountdownTimers(); setShowGame(false) }}
                >
                  ← Back
                </button>
              </div>

              <div
                className="relative w-full max-w-4xl h-[420px] sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/10 bg-gradient-to-b from-neutral-800 to-neutral-900 cursor-pointer select-none"
                onClick={handlePush}
              >
                <Canvas camera={{ position: [0, 1.2, 4], fov: 45 }} shadows>
                  <WrestlingClickerScene
                    onScore={handleScore}
                    onPenalty={handlePenalty}
                    comboRef={comboRef}
                    onResult={handleResult}
                    wrestlerRef={wrestlerRef}
                    active={phase === 'playing'}
                  />
                </Canvas>

                {phase === 'countdown' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <span className="text-7xl font-black text-white drop-shadow-lg">
                      {countdownLabel}
                    </span>
                  </div>
                )}

                {result && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 backdrop-blur-sm">

                    <h2
                      className="text-6xl sm:text-8xl font-black uppercase tracking-widest drop-shadow-[0_0_30px_rgba(255,255,255,0.8)] animate-pulse !text-white text-center px-4"
                    >
                      {result === 'win' ? '🏆 YOU WIN! 🏆' : '💀 YOU LOSE 💀'}
                    </h2>

                    <p className="mt-3 text-xl text-white/80">
                      {result === 'win'
                        ? 'You defeated your opponent!'
                        : 'Better luck next time!'}
                    </p>

                    <button
                      className="btn btn-lg mt-10 px-10 text-lg font-bold uppercase tracking-wide rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white border-none hover:scale-110 transition-transform duration-200"
                      onClick={handleRematch}
                    >
                      🔄 Rematch
                    </button>

                  </div>
                )}
              </div>

              <button
                className="btn btn-lg w-56 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-none font-bold tracking-wide shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition duration-300 disabled:opacity-40 disabled:shadow-none disabled:hover:scale-100"
                disabled={phase !== 'playing'}
                onClick={handlePush}
              >
                PUSH
              </button>

            </div>
          )}

        </div>
      </section>
    </PageLayout>
  )
}