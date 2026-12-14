import Footer from '../components/Footer.jsx'
import {
    Box,
    Container,
    Typography,
    Button,
    Card,
    CardContent,
    CardMedia
} from '@mui/material';

import CodeIcon from '@mui/icons-material/Code';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import PaletteIcon from '@mui/icons-material/Palette';



function Home() {
    return (
        <>
        
         <Box>

          

            <Box sx={{
                backgroundColor: '#F1C791',
                backgroundImage: 'url(/fondo-presentacion.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center bottom',
                backgroundRepeat: 'no-repeat',
                pt: { xs: 5, md: 8 },
                pb: { xs: 8, md: 12 }
            }}>
                <Container maxWidth="lg">

                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 4
                    }}>


                        <Box sx={{
                            flex: 1,
                            minWidth: 280
                        }}>

                            <Typography
                                variant="h2"
                                sx={{
                                    fontSize: { xs: '2.4rem', sm: '3rem', md: '3.75rem' },
                                    fontFamily: '"Times New Roman", times, serif',
                                    fontWeight: 'bold',
                                    color: '#1E1610'
                                }}
                            >
                                Mis Habilidades,
                                <Box component="span"
                                    sx={{ color: '#AA7C49' }}>
                                    {' '}Tu Solución
                                </Box>
                            </Typography>

                            <Typography
                                variant="h6"
                                sx={{
                                    fontFamily: 'serif',
                                    fontStyle: 'italic',
                                    color: '#805522',
                                    mt: 2
                                }}
                            >
                                Desarrollo · Conocimiento · Creatividad
                            </Typography>

                            <Typography sx={{
                                mt: 3,
                                color: '#261F18',
                            }}>
                                Un perfil versátil que combina tecnología,
                                conocimiento técnico y visión artística
                                para dar vida a ideas únicas.
                            </Typography>

                            

                        </Box>


                        <Box sx={{
                            flex: 1,
                            minWidth: 280,
                            display: 'flex',
                            justifyContent: 'center'
                        }}>

                            <Box
                                component="img"
                                src="/public/anubis.png"
                                alt="Anubis"
                                sx={{
                                    width: '100%',
                                    maxWidth: 400,
                                    objectFit: 'contain'
                                }}
                            />

                        </Box>

                    </Box>

                </Container>
            </Box>



            <Box
                id="sobre-mi"
                sx={{
                    py: 5,
                    backgroundColor: '#F6D09E'
                }}
            >
                <Container maxWidth="lg">

                    <Card
                        elevation={0}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            backgroundColor: '#F1C791',
                            border: '1px solid #AA7C49',
                            borderRadius: 3,
                            p: 2
                        }}
                    >

                        <Box sx={{
                            width: { xs: '100%', md: '18%' },
                            display: 'flex',
                            justifyContent: 'center',
                            borderRight: {
                                md: '1px solid #AA7C49'
                            },
                            py: 2
                        }}>

                            <Typography sx={{
                                fontSize: 65,
                                color: '#AA7C49',
                                fontFamily: 'serif'
                            }}>
                                𓂀
                            </Typography>

                        </Box>

                        <CardContent sx={{
                            flex: 1,
                            minWidth: 250
                        }}>

                            <Typography
                                variant="h4"
                                sx={{
                                    fontSize: { xs: '1.6rem', md: '2.125rem' },
                                    fontFamily: 'serif',
                                    color: '#261F18',
                                    fontWeight: 'bold'
                                }}
                            >
                                Sobre mí
                            </Typography>

                            <Typography sx={{
                                mt: 1,
                                color: '#261F18'
                            }}>
                                Soy una persona apasionada por aprender
                                y desarrollar nuevas habilidades.
                                Mi formación combina conocimientos
                                tecnológicos, técnicos y artísticos,
                                permitiéndome abordar diferentes
                                proyectos desde distintas perspectivas.
                            </Typography>

                        </CardContent>

                    </Card>

                </Container>
            </Box>



            <Box sx={{
                backgroundColor: '#F6D09E',
                py: 3
            }}>
                <Container maxWidth="lg">

                    <Card
                        elevation={0}
                        sx={{
                            display: 'flex',
                            flexDirection: {
                                xs: 'column',
                                md: 'row'
                            },
                            overflow: 'hidden',
                            borderRadius: 3,
                            border: '1px solid #AA7C49',
                            backgroundColor: '#261F18',
                            mb: 3
                        }}
                    >

                        <CardMedia
                            component="img"
                            image="/Espacio de programación cálido y creativo.png"
                            alt="Programación"
                            sx={{
                                    width: {
                                        xs: 'calc(100% - 32px)',
                                        md: 'calc(40% - 16px)'
                                    },
                                    height: {
                                        xs: 220,
                                        md: 280
                                    },
                                    objectFit: 'cover',
                                    borderRadius: 3,
                                    m: 2,
                                    flexShrink: 0
                                }}
                        />

                        <CardContent sx={{
                            flex: 1,
                            p: { xs: 2.5, md: 4 },
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center'
                        }}>

                            <CodeIcon sx={{
                                fontSize: 38,
                                color: '#CB9F6E'
                            }}/>

                            <Typography
                                variant="h4"
                                sx={{
                                    fontSize: { xs: '1.6rem', md: '2.125rem' },
                                    fontFamily: 'serif',
                                    fontWeight: 'bold',
                                    color: '#F8D6A6',
                                    mt: 1
                                }}
                            >
                                Área de Programación
                            </Typography>

                            <Typography sx={{
                                color: '#CB9F6E',
                                fontStyle: 'italic'
                            }}>
                                Soluciones digitales a medida
                            </Typography>

                            <Typography sx={{
                                mt: 2,
                                color: '#F8D6A6'
                            }}>
                                Desarrollo de aplicaciones web y software,
                                utilizando tecnologías y lenguajes de
                                programación para crear soluciones
                                funcionales, eficientes y escalables.
                            </Typography>

                            <Button
                                href="/programacion"
                                variant="outlined"
                                sx={{
                                    mt: 2,
                                    alignSelf: 'flex-start',
                                    color: '#CB9F6E',
                                    borderColor: '#AA7C49',
                                    borderRadius: 3,
                                    textTransform: 'none',
                                    '&:hover': {
                                        backgroundColor: '#AA7C49',
                                        color: '#1E1610'
                                    }
                                }}
                            >
                                Saber más →
                            </Button>

                        </CardContent>

                    </Card>

                </Container>
            </Box>



            <Box sx={{
                backgroundColor: '#F6D09E',
                py: 3
            }}>
                <Container maxWidth="lg">

                    <Card
                        elevation={0}
                        sx={{
                            display: 'flex',
                            flexDirection: {
                                xs: 'column',
                                md: 'row-reverse'
                            },
                            overflow: 'hidden',
                            borderRadius: 3,
                            border: '1px solid #AA7C49',
                            backgroundColor: '#F1C791',
                            mb: 3
                        }}
                    >

                        <CardMedia
                            component="img"
                            image="/Naturaleza muerta de embalsamamiento.png"
                            alt="Tanatopraxia"
                            sx={{
                                width: {
                                xs: 'calc(100% - 32px)',
                                md: 'calc(40% - 16px)'
                                },
                                height: {
                                xs: 220,
                                md: 280
                                },
                                objectFit: 'cover',
                                borderRadius: 3,
                                m: 2,
                                flexShrink: 0
                                }}
                        />

                        <CardContent sx={{
                            flex: 1,
                            p: { xs: 2.5, md: 4 },
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center'
                        }}>

                            <HealthAndSafetyIcon sx={{
                                fontSize: 38,
                                color: '#805522'
                            }}/>

                            <Typography
                                variant="h4"
                                sx={{
                                    fontSize: { xs: '1.6rem', md: '2.125rem' },
                                    fontFamily: 'serif',
                                    fontWeight: 'bold',
                                    color: '#261F18',
                                    mt: 1
                                }}
                            >
                                Área de Tanatopraxia
                            </Typography>

                            <Typography sx={{
                                color: '#805522',
                                fontStyle: 'italic'
                            }}>
                                Respeto, responsabilidad y conocimiento
                            </Typography>

                            <Typography sx={{
                                mt: 2,
                                color: '#261F18'
                            }}>
                                Formación de aproximadamente tres años
                                en tanatopraxia, con conocimientos sobre
                                el manejo responsable del cuerpo humano,
                                conservación y procedimientos básicos
                                de embalsamamiento.
                            </Typography>

                            <Button
                                href="/tanatopraxia"
                                variant="outlined"
                                sx={{
                                    mt: 2,
                                    alignSelf: 'flex-start',
                                    color: '#805522',
                                    borderColor: '#AA7C49',
                                    borderRadius: 3,
                                    textTransform: 'none',
                                    '&:hover': {
                                        backgroundColor: '#AA7C49',
                                        color: '#1E1610'
                                    }
                                }}
                            >
                                Saber más →
                            </Button>

                        </CardContent>

                    </Card>

                </Container>
            </Box>



            <Box sx={{
                backgroundColor: '#F6D09E',
                py: 3
            }}>
                <Container maxWidth="lg">

                    <Card
                        elevation={0}
                        sx={{
                            display: 'flex',
                            flexDirection: {
                                xs: 'column',
                                md: 'row'
                            },
                            overflow: 'hidden',
                            borderRadius: 3,
                            border: '1px solid #AA7C49',
                            backgroundColor: '#261F18',
                            mb: 3
                        }}
                    >

                        <CardMedia
                            component="img"
                            image="/Chica hongo en boceto cálido.png"
                            alt="Arte y diseño"
                            sx={{
                                width: {
                                xs: 'calc(100% - 32px)',
                                md: 'calc(40% - 16px)'
                                },
                                height: {
                                xs: 220,
                                md: 280
                                },
                                objectFit: 'cover',
                                borderRadius: 3,
                                m: 2,
                                flexShrink: 0
                                }}
                        />

                        <CardContent sx={{
                            flex: 1,
                            p: { xs: 2.5, md: 4 },
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center'
                        }}>

                            <PaletteIcon sx={{
                                fontSize: 38,
                                color: '#CB9F6E'
                            }}/>

                            <Typography
                                variant="h4"
                                sx={{
                                    fontSize: { xs: '1.6rem', md: '2.125rem' },
                                    fontFamily: 'serif',
                                    fontWeight: 'bold',
                                    color: '#F8D6A6',
                                    mt: 1
                                }}
                            >
                                Área Artística
                            </Typography>

                            <Typography sx={{
                                color: '#CB9F6E',
                                fontStyle: 'italic'
                            }}>
                                Diseño, composición y creatividad
                            </Typography>

                            <Typography sx={{
                                mt: 2,
                                color: '#F8D6A6'
                            }}>
                                Conocimientos sobre composición,
                                teoría del color y desarrollo de
                                concept art para crear diseños
                                estilizados y visualmente atractivos.
                            </Typography>

                            <Button
                                href="/artistica"
                                variant="outlined"
                                sx={{
                                    mt: 2,
                                    alignSelf: 'flex-start',
                                    color: '#CB9F6E',
                                    borderColor: '#AA7C49',
                                    borderRadius: 3,
                                    textTransform: 'none',
                                    '&:hover': {
                                        backgroundColor: '#AA7C49',
                                        color: '#1E1610'
                                    }
                                }}
                            >
                                Saber más →
                            </Button>

                        </CardContent>

                    </Card>

                </Container>
            </Box>



        </Box>
        <Footer/>
        </>
    )
}
export default Home