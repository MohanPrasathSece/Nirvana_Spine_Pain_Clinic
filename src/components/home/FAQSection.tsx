import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "What conditions do you treat?",
        answer: "We specialize in a wide range of spine and pain conditions, including back pain, neck pain, sciatica, herniated discs, spinal stenosis, osteoarthritis, and chronic pain syndromes.",
    },
    {
        question: "Do I need a referral to book an appointment?",
        answer: "No, you don't necessarily need a referral to book an appointment with Dr Vamshi Bharadwaj. You can contact us directly to schedule a consultation.",
    },
    {
        question: "What should I bring to my first appointment?",
        answer: "Please bring any previous medical records, X-rays, MRI scans, or other diagnostic reports related to your condition. Also, bring a list of medications you are currently taking.",
    },
    {
        question: "What treatment options are available?",
        answer: "We offer both surgical and non-surgical treatment options. This includes physical therapy, interventional pain management, minimally invasive spine surgery, and complex spinal reconstructions tailored to your specific needs.",
    },
    {
        question: "Where is the clinic located?",
        answer: "Our clinic is located in Kokapet, Hyderabad — conveniently accessible from Gachibowli, Financial District, and surrounding areas. Please visit our contact page for the specific address and directions.",
    },
    {
        question: "Is surgery always required for back or neck pain?",
        answer: "No. The majority of back and neck pain conditions can be treated without surgery. We prioritize non-surgical, minimally invasive approaches such as nerve blocks, epidural injections, and targeted physiotherapy before considering surgical options.",
    },
    {
        question: "How long does a consultation appointment take?",
        answer: "A typical first consultation takes approximately 30 to 45 minutes. This includes a review of your symptoms, clinical examination, discussion of your medical history, and a personalized treatment plan.",
    },
    {
        question: "How many sessions are needed before I see improvement?",
        answer: "This varies depending on the condition and treatment chosen. Many patients experience significant relief after 2 to 4 sessions. Your doctor will guide you on expected timelines based on your specific diagnosis.",
    },
    {
        question: "Can I get treatment if my MRI shows a disc bulge?",
        answer: "Yes. A disc bulge does not automatically mean you need surgery. In most cases, targeted non-surgical treatments effectively relieve pain and allow the disc to heal over time. Our specialist will evaluate your MRI along with your symptoms to create the right plan.",
    },
    {
        question: "Is pain management only for elderly patients?",
        answer: "No. Pain management is for anyone experiencing persistent or chronic pain, regardless of age. We regularly treat working professionals, young adults, and elderly patients alike.",
    },
    {
        question: "What should I do if my pain suddenly gets worse?",
        answer: "Do not ignore sudden worsening of pain, especially if accompanied by numbness, tingling, or weakness in the arms or legs. Contact our clinic immediately or seek emergency care if symptoms are severe.",
    },
    {
        question: "How do I book an appointment?",
        answer: "You can book an appointment by calling us at +91 93928 34992, or by filling out the appointment form on our Contact page. We will confirm your slot at the earliest.",
    },
    {
        question: "Do you offer online or teleconsultation?",
        answer: "Yes, teleconsultation is available for follow-up appointments and initial queries. Please contact us to check availability and schedule a virtual consultation.",
    },
];

const FAQSection = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "author": { "@id": "https://nirvanapainclinic.com/#doctor" },
        "reviewedBy": { "@id": "https://nirvanapainclinic.com/#doctor" },
        "datePublished": "2024-01-01",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    return (
        <section className="section-padding bg-secondary/50">
            <script type="application/ld+json" className="dynamic-schema">
                {JSON.stringify(faqSchema)}
            </script>
            <div className="container-medical">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Find answers to common questions about our treatments and services.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`} className="border-b border-border/50">
                                <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline hover:text-primary transition-colors py-6">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
