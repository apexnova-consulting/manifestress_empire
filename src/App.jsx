import { motion } from 'framer-motion'
import { Sparkles, Heart, Shield, Users } from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
}

function App() {
  return (
    <div className="min-h-screen bg-cream-sand botanical-pattern">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full py-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto flex justify-center">
          <img 
            src="/logo.png" 
            alt="The Manifestress Empire" 
            className="h-16 sm:h-20 md:h-24 w-auto object-contain"
          />
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-deep-chocolate mb-6 leading-tight"
          >
            From Desperate Wanting<br />to Certain Having
          </motion.h1>
          
          <motion.p
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            className="text-lg sm:text-xl md:text-2xl text-warm-taupe mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            The trial-and-error ends here. Welcome to the sanctuary where your 3D reality finally catches up to your soul's expansion.
          </motion.p>

          <motion.a
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            href="https://www.skool.com/manifestress-empire"
            target="_blank"
            rel="noopener noreferrer"
            className="arch-button inline-block bg-deep-chocolate text-cream-sand px-8 sm:px-12 py-4 sm:py-5 rounded-full text-lg sm:text-xl font-semibold hover:bg-opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 relative"
          >
            Join the Empire on Skool
          </motion.a>
        </div>
      </section>

      {/* Video Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-5xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-deep-chocolate mb-4">
              A Message from Your Coach
            </h2>
            <p className="text-lg sm:text-xl text-warm-taupe max-w-2xl mx-auto">
              You were always meant to be here. Inside the Empire, we don't just manifest—we elevate.
            </p>
          </motion.div>

          <motion.div 
            variants={fadeInUp}
            className="relative rounded-3xl sm:rounded-[3rem] overflow-hidden shadow-2xl bg-gradient-to-br from-deep-chocolate to-warm-taupe p-2 sm:p-3"
          >
            <div className="arch-shape bg-cream-sand p-4 sm:p-6 md:p-8">
              <div className="relative w-full aspect-video rounded-2xl sm:rounded-3xl overflow-hidden bg-deep-chocolate shadow-inner">
                <video
                  className="w-full h-full object-cover"
                  controls
                  poster="/logo.png"
                  preload="metadata"
                >
                  <source src="/intro-video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Two Pillars Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
            {/* Pillar 1 */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-3xl sm:rounded-[3rem] p-8 sm:p-10 lg:p-12 shadow-lg hover:shadow-2xl transition-all duration-300 border border-warm-taupe/20"
            >
              <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-muted-gold/20 mb-6">
                <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-muted-gold" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-deep-chocolate mb-4">
                Mindset & Manifestation Mastery
              </h3>
              <p className="text-base sm:text-lg text-warm-taupe leading-relaxed">
                Shift from desperation to certainty. Master the energetic and practical methods to call in your desires with precision.
              </p>
            </motion.div>

            {/* Pillar 2 */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-3xl sm:rounded-[3rem] p-8 sm:p-10 lg:p-12 shadow-lg hover:shadow-2xl transition-all duration-300 border border-warm-taupe/20"
            >
              <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-muted-gold/20 mb-6">
                <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-muted-gold" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-deep-chocolate mb-4">
                Subconscious Clearing
              </h3>
              <p className="text-base sm:text-lg text-warm-taupe leading-relaxed">
                The real transformation happens deep. Dismantle money blocks, relationship hurdles, and abundance plateaus for good.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Sanctuary Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div variants={fadeInUp} className="mb-8">
            <div className="flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-muted-gold/20 mx-auto mb-6">
              <Shield className="w-10 h-10 sm:w-12 sm:h-12 text-muted-gold" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-deep-chocolate mb-6">
              The Sanctuary
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-warm-taupe leading-relaxed max-w-3xl mx-auto">
              This is more than a community; it's your sanctuary. A safe place to heal, grow, and witness your highest-level transformation.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10">
            <a
              href="https://www.skool.com/manifestress-empire"
              target="_blank"
              rel="noopener noreferrer"
              className="arch-button inline-block bg-deep-chocolate text-cream-sand px-8 sm:px-12 py-4 sm:py-5 rounded-full text-lg sm:text-xl font-semibold hover:bg-opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 relative"
            >
              Join the Empire on Skool
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 border-t border-warm-taupe/20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center mb-4">
              <Users className="w-5 h-5 sm:w-6 sm:h-6 text-warm-taupe mr-2" />
              <p className="text-sm sm:text-base text-warm-taupe">
                <a 
                  href="mailto:TheManifestress888@gmail.com" 
                  className="hover:text-deep-chocolate transition-colors duration-300"
                >
                  TheManifestress888@gmail.com
                </a>
              </p>
            </div>
            <p className="text-xs sm:text-sm text-warm-taupe/70 mt-4">
              © {new Date().getFullYear()} The Manifestress Empire. All rights reserved.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}

export default App

