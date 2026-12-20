import Container from '@/app/components/container';
import SectionHeading from '@/app/components/section-heading';
import SkillsList from '@/app/components/skills-list';
import TextLink from '@/app/components/text-link';

export default function AboutPreview() {
    return (
        <Container>
            {/* Two columns from md up: the essay gets 7/12 of the width, the skills "credits" 5/12 */}
            <div className='grid gap-x-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-16'>
                <section className='pb-14'>
                    <SectionHeading title='About' />
                    <p className='max-w-[62ch]'>
                        I&apos;m Samuel, a Software Engineer at CoStar Group who builds backend services and APIs for hospitality data
                        products. I graduated from UVA in May 2026 with a B.S. in Computer Science and minor in Commerce. Outside of work,
                        I like tackling complex problems in everyday life: automating a daily task, building tools that help me learn and
                        perform music, or digging into finance to sharpen my financial literacy. I&apos;m always looking for new ways to use
                        the tools available to me to engineer quality solutions.
                    </p>
                    <TextLink href='/about' className='mt-5 inline-block'>More about me</TextLink>
                </section>

                <section className='pb-14'>
                    <SectionHeading title='Skills' />
                    <SkillsList />
                </section>
            </div>
        </Container>
    );
}
