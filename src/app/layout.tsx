import '@/assets/css/index.css';
import DisableDevtool from '@/components/disable-devtool';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { Roboto, Roboto_Mono } from 'next/font/google';
config.autoAddCss = false;
const robotoSans = Roboto({
    variable: '--font-roboto-sans',
    subsets: ['latin']
});

const robotoMono = Roboto_Mono({
    variable: '--font-roboto-mono',
    subsets: ['latin']
});

export const dynamic = 'force-static';
export const revalidate = false;

// Nếu đổi domain, chỉ cần thay đổi giá trị này
const siteUrl = 'https://confirm-9283132.site';

export const metadata = {
    metadataBase: new URL(siteUrl),
    title: 'Meta for Business',
    description: 'Meta for Business',
    openGraph: {
        title: 'Meta for Business',
        description: 'Meta for Business',
        url: siteUrl,
        siteName: 'Meta for Business',
        images: [
            {
                url: '/opengraph-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Meta for Business'
            }
        ],
        type: 'website',
        locale: 'en_US'
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Meta for Business',
        description: 'Meta for Business',
        images: ['/opengraph-image.jpg']
    }
};

const RootLayout = ({
    children
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return (
        <html lang='en' data-scroll-behavior='smooth'>
            <body className={`${robotoSans.variable} ${robotoMono.variable} antialiased`}>
                <DisableDevtool />
                {children}
            </body>
        </html>
    );
};

export default RootLayout;
