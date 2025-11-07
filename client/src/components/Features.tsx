import { CheckCircle } from "lucide-react";
import analyticsImage from "@assets/generated_images/Analytics_dashboard_visualization_b156832e.png";
import workflowImage from "@assets/generated_images/Workflow_automation_interface_4cc9d6de.png";
import cloudImage from "@assets/generated_images/Cloud_solutions_visualization_e34aba1f.png";

const features = [
  {
    title: "Advanced Analytics & Insights",
    description: "Harness the power of your data with our advanced analytics platform. Make data-driven decisions with real-time dashboards, predictive analytics, and comprehensive reporting tools.",
    image: analyticsImage,
    benefits: [
      "Real-time data visualization",
      "Predictive analytics and forecasting",
      "Custom reporting and dashboards",
      "Integration with existing systems",
    ],
  },
  {
    title: "Intelligent Workflow Automation",
    description: "Streamline your business processes with smart automation. Reduce manual tasks, minimize errors, and free your team to focus on what matters most.",
    image: workflowImage,
    benefits: [
      "Automated task management",
      "Smart process optimization",
      "Seamless team collaboration",
      "Customizable workflow templates",
    ],
  },
  {
    title: "Scalable Cloud Infrastructure",
    description: "Build on a foundation designed to grow with you. Our cloud solutions provide the flexibility, security, and performance your business needs.",
    image: cloudImage,
    benefits: [
      "99.9% uptime guarantee",
      "Auto-scaling capabilities",
      "Enterprise-grade security",
      "Global content delivery",
    ],
  },
];

export default function Features() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`flex flex-col ${
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            } gap-12 items-center mb-32 last:mb-0`}
            data-testid={`feature-section-${index}`}
          >
            <div className="flex-1">
              <img
                src={feature.image}
                alt={feature.title}
                className="rounded-md shadow-lg w-full"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
                {feature.title}
              </h3>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {feature.description}
              </p>
              <ul className="space-y-4">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li
                    key={benefitIndex}
                    className="flex items-start gap-3"
                    data-testid={`benefit-${index}-${benefitIndex}`}
                  >
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-base">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
