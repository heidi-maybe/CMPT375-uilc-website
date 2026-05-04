"use client";
import Image from "next/image";
import Link from "next/link";
import Section from "@/components/shared/Section";
import Infocard from "@/components/shared/Infocard";
import LinkButton from "@/components/shared/LinkButton";

const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[400px] sm:min-h-[500px] flex items-center overflow-hidden">
        <video 
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
          aria-hidden="true">
            <source src="videos/homepage-broll.mov"/>
        </video>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-[var(--color-primary-dark)]/80" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div className="max-w-5xl">
              <p role="note" className="text-center text-white text-2xl md:text-3xl font-extrabold">
                DISABILITY LED + PEER DRIVEN
                <br/>
                DRIVEN SINCE 1982
              </p>
              <h1 id="top" className="text-center justify-start text-white text-5xl md:text-7xl font-black my-10">
                Live Without Limits!
              </h1>
              <p className="justify-start text-center text-white text-2xl font-medium mx-22">
                We are a non-residential organization providing free resource services, classes, advocacy and support 
                to help you live independently on your own terms
              </p>
              <div className="flex gap-20 md:gap-50 lg:gap-80 flex-wrap flex items-center justify-center mt-20">
                <LinkButton href="/programs" variant="rounded" size="lg">
                  Explore Our Services
                </LinkButton>
                <LinkButton href="/contact" variant="rounded" size="lg">
                  Talk To A Peer Specialist
                </LinkButton>
              </div>
            </div>
        </div>
      </section>

      {/* ABOUT THE UILC */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="justify-start text-[var(--color-primary)] text-2xl font-medium pb-4">
            ABOUT THE UILC
          </p>
          <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">
              People are the experts on their own lives
            </h2>
          </header>
          <div className="ml-15">
            <p className="text-black text-xl font-medium mb-4">
              The Utah Independent Living Center is a 501 &copy;3 nonprofit organization
              funded by government and private grants, as well as private donations
              from community members and advocates.
            </p>
            <p className="text-black text-xl font-medium mb-4">
              Authorized by the Rehabilitation Act of 1973, UILC has been part of a
              nationwide network of 400+ Centers for Independent Living since 1981 —
              one of six serving Utah.
            </p>
            <div>
              <LinkButton href="/about/mission" variant="rounded" size="lg">
                Learn More About Us
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="justify-start text-[var(--color-primary)] text-2xl font-medium pb-4">
            WHAT WE OFFER
          </p>
          <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">
              Resources built around you and the community
            </h2>
          </header>
          <div className="ml-15 mb-10">
            <div className="md:max-w-[65%]">
              <p className="text-black text-xl font-medium mb-10">
                Whatever you need, we&apos;ll help you find the path forward — because when people have the right support,
                there&apos;s no limit to what&apos;s possible.
              </p>
            </div>
          </div>
          <div className="ml-15 mb-10">
              <LinkButton href="/calendar" variant="rounded" size="lg">
                View Upcoming Classes
              </LinkButton>
            </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Infocard
              title="Services & Programs"
              imageSrc="/images/UILC_classroom014.jpg"
              imageAlt="Closeup photos of Utah Independent Living Center members participating in a classroom session."
              buttonText="Explore Our Services"
              buttonHref="/programs"
            >
              All services are free. From peer support, benefits counseling,
              housing assistance, and nursing home transition, to assistive
              technology, equipment loans, Deaf and ASL services, youth
              programs, and independent living skills classes we meet you
              where you are.
            </Infocard>

            <Infocard
              title="Advocacy"
              imageSrc="/images/UILC_walking_in_staged07.jpg"
              imageAlt="Utah Independent Living Center members walking into the building before a professional development class."
              buttonText="Learn About Advocacy"
              buttonHref="/about/advocacy"
            >
              From the legislative engagement to the neighborhood, we advocate
              for policies that protect disability rights, mobilize communities
              to take action that empower individuals with the tools they need
              to thrive.
            </Infocard>

            <Infocard
              title="Make a Difference"
              imageSrc="/images/UILC_garden013.jpg"
              imageAlt="Close up of the Utah Independent Living Center gardens, located just outside the building."
              buttonText="Get Involved"
              buttonHref="/get-involved"
            >
              Every donation, volunteer hour, and act of advocacy helps us
              keep our services free for everyone who needs them. Whether
              you give financially, share your time, or simply spread the
              word, your support makes it possible for people across Salt
              Lake, Summit, and Tooele Counties to live without limits.
            </Infocard>
          </div>
        </div>
        <div className="border-y-[var(--color-secondary-light)] border-x-white border-3 mx-[25%] my-20">
          <p className="text-center justify-start text-black mb-4 text-4xl font-extrabold mt-10">
            Need to rent equipment?
          </p>
          <div className="flex justify-center items-center mb-10 max-w[50%]">
            <LinkButton href="/equipment-loans" variant="rounded" size="lg" className="text-center">
              Go to Equipment Loans
            </LinkButton>
          </div>
        </div>
      </section>

      
      {/* OUR IMPACT */}
      <Section background="dark">
        <div className="flex flex-col lg:flex-row gap-13 mx-10">
          <div className="basis-2/3 justify-center items-center">
            <div className="min-w-[300] max-w-[810]">
              <Image
              src="/images/UILC_classroom018.jpg"
              alt="Closeup photos of Utah Independent Living Center members participating in a classroom session."
              width={810}
              height={594}
              className="w-full h-auto rounded-2xl"
              />
            </div>
          </div>
          <div className="">
            <h2 className="justify-start text-white text-5xl font-black sm:justify-center sm:text-center">
              OUR IMPACT
            </h2>
            <div className="flex flex-row mt-10 sm:justify-center sm:items-center">
              <div className="relative w-full h-[auto]">
                <div className="
                  relative pl-8 
                  before:content-[''] 
                  before:absolute 
                  before:left-0 
                  before:top-1/2 
                  before:-translate-y-1/2 
                  before:w-1.5 
                  before:h-[78%] 
                  before:bg-[var(--color-secondary-light)] ">
                  <div className="flex flex-col gap-6">
                    {[
                      "Helped 2,000+ Utahns secure housing, transportation, and accessibility resources",
                      "Provided $50,000+ in assistive technology for mobility and independence",
                      "Guided 900 youth through life-skills and job-readiness programs",
                      "Connected hundreds to resources through peer mentor and referral networking"
                    ].map((text, index) => (
                      <div key={index} className="relative">
                        <div className="absolute left-[-37px] top-1/2 -translate-y-1/2 w-4 h-4 bg-[var(--color-secondary-light)]" />
                        <p className="text-white text-xl font-medium">
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-20 md:mt-10 flex justify-center">
              <LinkButton href="/voices" variant="light" size="lg">
                Success Stories
              </LinkButton>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center mt-10 ml-35 md:ml-60 lg:ml-80">
          <div className="border-l-3 border-[var(--color-secondary-light)] pl-6">
          <p className="w-[64%] h-auto justify-start italic text-xl font-medium">
            “Before I found the CIL, I didn’t think living on my own was possible. My peer specialist helped me figure out housing, benefits, and everything in between. I’ve been in my own apartment for two years now.”
          </p>
          <p className="justify-start italic text-xl font-medium mt-6 w-[64%]">
            — Community member, transition services
          </p>
          </div>
        </div>
      </Section>

      {/* info cards bottom and jump to top */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-10">
          <Infocard
            title="Support Our Mission"
            buttonText="Donate"
            buttonHref="/donate"
          >
            Your donation helps us keep every service free for people who
            need it most.
          </Infocard>

          <Infocard
            title="Stay Informed"
            buttonText="Join Our Newsletter"
            buttonHref="/about/newsletter"
          >
            Get news, events, and resources delivered to your inbox.
          </Infocard>

          <Infocard
            title="Get in Touch"
            buttonText="Contact Us"
            buttonHref="/contact"
          >
            Ready to get started or have a question? We&rsquo;d love to hear
            from you.
          </Infocard>
        </div>
        <div className="my-20">
          <div className="flex justify-center items-center">
            <Image
              src="/images/up-arrow.png"
              alt="Up arrow in a circle."
              width={30}
              height={30}
              className=""
            />
          </div>
          <div className="flex justify-center items-center">
          <Link href="#top" onClick={(e) => scrollToSection(e, 'top')} className="text-[var(--color-primary)] text-xl font-medium underline">
            Scroll to top
          </Link>
          </div>
        </div>
      </section>
    </>
  );
}
