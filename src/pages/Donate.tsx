import { motion } from "framer-motion";
import { useState } from "react";
import { Heart, CreditCard, Gift, Users } from "lucide-react";

const Donate = () => {
  const [amount, setAmount] = useState(500);
  const [frequency, setFrequency] = useState("one-time");

  const predefinedAmounts = [100, 250, 500, 1000, 2500, 5000];

  const impactData = {
    100: "5 meals for children",
    250: "12 meals for families", 
    500: "25 meals for communities",
    1000: "50 meals + nutrition support",
    2500: "125 meals + cooking supplies",
    5000: "250 meals + community kitchen"
  };

  const handleDonate = () => {
    // Placeholder for payment integration
    alert(`Thank you for your generous donation of ₹${amount}! Payment integration would be implemented here.`);
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-primary py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Heart className="h-16 w-16 text-spiritual-gold mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Make a <span className="text-spiritual-gold">Difference</span> Today
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Your donation directly transforms lives. Every rupee contributed helps us serve nutritious meals 
              with love and compassion to those who need it most.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Donation Form Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Donation Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="spiritual-card"
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">Choose Your Contribution</h2>
              
              {/* Frequency Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-3">Donation Frequency</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setFrequency("one-time")}
                    className={`p-4 border rounded-lg text-center transition-all ${
                      frequency === "one-time" 
                        ? "border-primary bg-primary/10 text-primary" 
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Gift className="h-6 w-6 mx-auto mb-2" />
                    <span className="font-medium">One-time</span>
                  </button>
                  <button
                    onClick={() => setFrequency("monthly")}
                    className={`p-4 border rounded-lg text-center transition-all ${
                      frequency === "monthly" 
                        ? "border-primary bg-primary/10 text-primary" 
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Users className="h-6 w-6 mx-auto mb-2" />
                    <span className="font-medium">Monthly</span>
                  </button>
                </div>
              </div>

              {/* Amount Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-3">Select Amount (₹)</label>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {predefinedAmounts.map((predefinedAmount) => (
                    <button
                      key={predefinedAmount}
                      onClick={() => setAmount(predefinedAmount)}
                      className={`p-3 border rounded-lg text-center transition-all ${
                        amount === predefinedAmount 
                          ? "border-primary bg-primary/10 text-primary" 
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      ₹{predefinedAmount}
                    </button>
                  ))}
                </div>
                
                {/* Custom Amount */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">₹</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
                    className="w-full pl-8 pr-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Enter custom amount"
                  />
                </div>
              </div>

              {/* Impact Display */}
              <div className="mb-6 p-4 bg-muted/50 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">Your Impact:</h3>
                <p className="text-primary font-medium">
                  ₹{amount} = {impactData[amount as keyof typeof impactData] || `${Math.floor(amount/20)} meals for those in need`}
                </p>
              </div>

              {/* Donate Button */}
              <button
                onClick={handleDonate}
                className="w-full btn-spiritual flex items-center justify-center space-x-2"
              >
                <CreditCard className="h-5 w-5" />
                <span>Donate ₹{amount} {frequency === "monthly" ? "Monthly" : "Now"}</span>
              </button>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Your donation is secure and helps us serve meals with love. Tax receipts will be provided.
              </p>
            </motion.div>

            {/* Impact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="spiritual-card">
                <h3 className="text-xl font-bold text-foreground mb-4">Where Your Money Goes</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Food & Ingredients</span>
                    <span className="font-semibold text-primary">75%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Distribution & Logistics</span>
                    <span className="font-semibold text-secondary">15%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Operations & Admin</span>
                    <span className="font-semibold text-accent">10%</span>
                  </div>
                </div>
              </div>

              <div className="spiritual-card">
                <h3 className="text-xl font-bold text-foreground mb-4">Recent Impact</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span>5,200 meals served this month</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-secondary rounded-full"></div>
                    <span>12 communities reached weekly</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-spiritual-gold rounded-full"></div>
                    <span>150 volunteer hours donated</span>
                  </div>
                </div>
              </div>

              <div className="spiritual-card">
                <h3 className="text-xl font-bold text-foreground mb-4">Monthly Donor Benefits</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Regular impact reports</li>
                  <li>• Exclusive volunteer opportunities</li>
                  <li>• Recognition in our community</li>
                  <li>• Tax benefits under 80G</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;