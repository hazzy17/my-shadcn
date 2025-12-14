// Contact.jsx
import SocialsCard from "../components/Socials.jsx"
import { ContactCard } from "../components/ContactCard.jsx"

export default function Contact(){
    return (
        // Matches the light teal/mint background
        <div className="min-h-screen bg-teal-50 dark:bg-neutral-900 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">

                {/* Header Section */}
                <header className="text-center mb-12">
                    <h1 className="text-2xl font-semibold text-teal-700 dark:text-teal-300 mb-2">
                        Contact Us
                    </h1>
                    <p className="text-lg text-neutral-600 dark:text-neutral-400">
                        Ready to transform your space? Contact us today.
                    </p>
                </header>

                {/* Main Content Container (The white box in your image) */}
                <div className="bg-white dark:bg-neutral-800 border border-teal-300 dark:border-teal-700 rounded-lg shadow-2xl overflow-hidden">

                    {/* Responsive Grid: Two columns on medium/large screens, stack on small screens */}
                    <div className="grid grid-cols-1 md:grid-cols-2">

                        {/* Left Side: Contact Info (SocialsCard) */}
                        <div className="p-6 sm:p-10 border-b md:border-b-0 md:border-r border-teal-200 dark:border-teal-700">
                            {/* We pass a prop to SocialsCard to adjust its layout */}
                            <SocialsCard isInfoLayout={true} />
                        </div>

                        {/* Right Side: Contact Form (ContactCard) */}
                        <div className="p-6 sm:p-10">
                            {/* We pass a prop to ContactCard to adjust its layout */}
                            <ContactCard isContained={true} />
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}