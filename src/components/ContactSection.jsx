import { Instagram, Linkedin, Mail, MapPin, Phone, Quote, Send, Twitter }  from "lucide-react"
import {cn} from "@/lib/Utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Description } from "@radix-ui/react-toast";
import { use } from "react";


export const ContactSection = () => {

    const {toast} = useToast();
    const[isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        setIsSubmitting(true);

        setTimeout(() => {
            toast({
                title: "Message Sent",
                description: "Thankyou for your message. I'll get back to u.",
            });
            setIsSubmitting(false);
        }, 1500);
    }

    return (
        <section id="contact" className="py-24 px-4 relative bg-seconday/30">
            
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Get In <span className="text-primary">Touch</span> </h2>
                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto"> How a project in mind or want to collaborate? Feel free to reach out, I'm always open to discussing new opportunities </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                        
                        <div className="space-y-6 justify-center ">  
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10 ">
                                    <Mail className="h-6 w-6 text-primary"/> {" "}
                                </div>
                                <div>
                                    <h4 className="font-medium">Email</h4>
                                    <a href="mailto:lawanyaveer@gmail.com" className="text-muted-foreground hover:text-primary transition-colors"> lawanyaveer@gmail.com </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10 ">
                                    <Phone className="h-6 w-6 text-primary"/> {" "}
                                </div>
                                <div>
                                    <h4 className="font-medium">Phone</h4>
                                    <a href="tel:9561357200" className="text-muted-foreground hover:text-primary transition-colors"> +(91) 9561357200 </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10 ">
                                    <MapPin className="h-6 w-6 text-primary"/> {" "}
                                </div>
                                <div>
                                    <h4 className="font-medium"> Location </h4>
                                    <a className="text-muted-foreground hover:text-primary transition-colors"> Katol,Maharashtra,India </a>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8">
                            <h4 className="font-medium mb-4 ">Connect With Me</h4>
                            <div className="flex space-x-4 justify-center">
                                <a href="https://www.linkedin.com/in/lawanya-veer/" target="_blank"> <Linkedin/> </a>
                                <a href="https://x.com/lawanya_veer" target="_blank"> <Twitter/> </a>
                                <a href="https://www.instagram.com/lawanya.veer/" target="_blank"> <Instagram/> </a>
                                <a href="https://leetcode.com/u/lawanyaveer/" target="_blank"> <Quote/> </a>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card  p-8 rounded-lg shadow-xs" onSubmit={handleSubmit}>
                        <h3 className="text-2xl font-semibold mb-6 "> Send a Message </h3>
                        <form className="space-y-6" action="">
                            <div className="pt-2">
                                <label htmlFor="name" className="block text-sm font-medium mb-2"> {" "}  Your Name</label>
                                <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" placeholder="Lawanya Veer" />
                            </div>

                            <div >
                                <label htmlFor="email" className="block text-sm font-medium mb-2"> {" "}  Your Email</label>
                                <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" placeholder="lawanyaveer@gmail.com" />
                            </div>

                            <div >
                                <label htmlFor="message" className="block text-sm font-medium mb-2">{" "} Your Message</label>
                                <textarea id="message" name="message" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:oytline-hidden focus:ring-2 focus:ring-primary resize-none" placeholder="Hello, I'd like to talk about..."/>
                            </div>

                            <button type="submit" disabled={isSubmitting} className={cn("cosmic-button w-full flex items-center justify-center gap-2 ")}> {isSubmitting ? "Sending..." : "Send Message"}
                                <Send size={16} />
                            </button>

                        </form>

                    </div>

                </div>
            </div>

        </section>
    )
}

