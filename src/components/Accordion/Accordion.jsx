import { useState } from "react";
import "./Accordion.css";

const Accordion = () => {
  const items = [
    {
      title: "Delivery Timelines",
      description:
        "Orders are shipped within 24 hours and usually delivered within 3 to 5 business days depending on your location."
    },
    {
      title: "Easy Returns",
      description:
        "You can return any product within 7 days of delivery. Pickup will be arranged at your doorstep."
    },
    {
      title: "Secure Payments",
      description:
        "All payments are encrypted and processed through trusted payment gateways for complete security."
    },
    {
      title: "Customer Assistance",
      description:
        "Our support team is available 24/7 to assist you with orders, payments, or product queries."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="accordion-container">
      {items.map((item, index) => (
        <div className="accordion-item" key={index}>
          <div
            className="accordion-header"
            onClick={() =>
              setActiveIndex(activeIndex === index ? null : index)
            }
          >
            <h3>{item.title}</h3>
            <span>{activeIndex === index ? "−" : "+"}</span>
          </div>

          {activeIndex === index && (
            <div className="accordion-body">
              <p>{item.description}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
