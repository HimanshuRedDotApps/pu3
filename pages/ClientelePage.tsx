import { motion } from 'motion/react';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PageBreadcrumbs } from '../components/PageBreadcrumbs';

interface ClientelePageProps {
  onNavigate?: (page: string) => void;
}

export default function ClientelePage({ onNavigate }: ClientelePageProps) {
  const corporateCompanies = [
    {
      name: 'Singapore Airlines',
      logo: 'singapore-airlines-logo'
    },
    {
      name: 'Marina Bay Sands',
      logo: 'marina-bay-sands-logo'
    },
    {
      name: 'DBS Bank',
      logo: 'dbs-bank-logo'
    },
    {
      name: 'Shangri-La Hotels',
      logo: 'shangri-la-logo'
    },
    {
      name: 'Singapore Tourism Board',
      logo: 'singapore-tourism-logo'
    },
    {
      name: 'Raffles Hospital',
      logo: 'raffles-hospital-logo'
    },
    {
      name: 'Resorts World Sentosa',
      logo: 'resorts-world-logo'
    },
    {
      name: 'CapitaLand',
      logo: 'capitaland-logo'
    }
  ];

  const collaborations = [
    {
      name: 'Singapore Food Festival',
      logo: 'singapore-food-festival-logo'
    },
    {
      name: 'Asian Civilisations Museum',
      logo: 'asian-civilisations-museum-logo'
    },
    {
      name: 'Malay Heritage Centre',
      logo: 'malay-heritage-centre-logo'
    },
    {
      name: 'Singapore Cultural Foundation',
      logo: 'singapore-cultural-foundation-logo'
    },
    {
      name: 'World Gourmet Summit',
      logo: 'world-gourmet-summit-logo'
    },
    {
      name: 'Singapore Restaurant Association',
      logo: 'singapore-restaurant-association-logo'
    }
  ];

  return (
    <div className="min-h-screen bg-[#fefdf9] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Breadcrumbs */}
        <PageBreadcrumbs 
          items={[
            { label: 'Home', href: '/' },
            { label: 'Our Portfolio', href: '/portfolio' },
            { label: 'Clientele' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Corporate Companies */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#033A58] mb-4">CORPORATE COMPANIES</h2>
            <p className="text-[#6b5b52] max-w-2xl mx-auto">
              Trusted partners in Singapore's corporate landscape who rely on our exceptional catering and dining services
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8">
            {corporateCompanies.map((company, index) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Card className="border-[#8b4513]/10 hover:shadow-lg transition-all duration-300 bg-white">
                  <CardContent className="p-8 flex flex-col items-center justify-center h-32">
                    <div className="w-full h-16 flex items-center justify-center mb-2">
                      <ImageWithFallback
                        src={`https://images.unsplash.com/photo-${
                          company.logo === 'singapore-airlines-logo' ? '1568296458746-1ac80b94c9b2' :
                          company.logo === 'marina-bay-sands-logo' ? '1512453979798-5ea266f8880c' :
                          company.logo === 'dbs-bank-logo' ? '1454165804606-c097d4284e02' :
                          company.logo === 'shangri-la-logo' ? '1566073771259-6a8506099107' :
                          company.logo === 'singapore-tourism-logo' ? '1524721720424-b4b48dd74dda' :
                          company.logo === 'raffles-hospital-logo' ? '1559757175-ce28ce9740b5' :
                          company.logo === 'resorts-world-logo' ? '1540979388789-6cee28a1cdc9' :
                          '1460925895917-afdab827c52f'
                        }?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=200&h=100`}
                        alt={`${company.name} logo`}
                        className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                      />
                    </div>
                    <h3 className="text-sm font-medium text-[#2d1810] text-center leading-tight">
                      {company.name}
                    </h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Collaborations */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#033A58] mb-4">COLLABORATIONS</h2>
            <p className="text-[#6b5b52] max-w-2xl mx-auto">
              Strategic partnerships with cultural institutions and culinary organizations to promote authentic Malay heritage
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
            {collaborations.map((collaboration, index) => (
              <motion.div
                key={collaboration.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Card className="border-[#8b4513]/10 hover:shadow-lg transition-all duration-300 bg-white">
                  <CardContent className="p-8 flex flex-col items-center justify-center h-36">
                    <div className="w-full h-20 flex items-center justify-center mb-3">
                      <ImageWithFallback
                        src={`https://images.unsplash.com/photo-${
                          collaboration.logo === 'singapore-food-festival-logo' ? '1555939594-58d7cb561ad1' :
                          collaboration.logo === 'asian-civilisations-museum-logo' ? '1518998053901-5348d3961a04' :
                          collaboration.logo === 'malay-heritage-centre-logo' ? '1513475382585-d06e58bcb0e0' :
                          collaboration.logo === 'singapore-cultural-foundation-logo' ? '1507003211169-0a1dd7bf7637' :
                          collaboration.logo === 'world-gourmet-summit-logo' ? '1414235077428-338989a2e8c0' :
                          '1551218808-71ff0e6dcbda'
                        }?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=200&h=120`}
                        alt={`${collaboration.name} logo`}
                        className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                      />
                    </div>
                    <h3 className="text-sm font-medium text-[#2d1810] text-center leading-tight">
                      {collaboration.name}
                    </h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}