import {
    Box,
    Container,
    Typography,
    Button,
    Card,
    CardContent,
    CardMedia,
    Chip
} from '@mui/material';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Footer from '../components/Footer';

function Artistica() {
    return (
        <>

        <Box>

            

            <Box sx={{
                backgroundColor: '#F1C791',
                py: { xs: 5, md: 8 }
            }}>
                <Container maxWidth="lg">

                    <Button
                        href="/"
                        startIcon={<ArrowBackIcon />}
                        sx={{
                            color: '#805522',
                            textTransform: 'none',
                            mb: 3,
                            '&:hover': {
                                backgroundColor: 'transparent',
                                color: '#1E1610'
                            }
                        }}
                    >
                        Volver al inicio
                    </Button>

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

                            <Typography sx={{
                                color: '#805522',
                                letterSpacing: 4,
                                fontSize: 14,
                                fontWeight: 'bold'
                            }}>
                                EXPOSICIÓN · SALA III
                            </Typography>

                            <Typography
                                variant="h2"
                                sx={{
                                    fontSize: { xs: '2.4rem', sm: '3rem', md: '3.75rem' },
                                    fontFamily: 'serif',
                                    fontWeight: 'bold',
                                    color: '#1E1610',
                                    mt: 1
                                }}
                            >
                                Área
                                <Box component="span"
                                    sx={{ color: '#AA7C49' }}>
                                    {' '}Artística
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
                                Anatomía · Proporción · Expresión
                            </Typography>

                            <Typography sx={{
                                mt: 3,
                                color: '#261F18'
                            }}>
                                Creación y diseño de personajes basados
                                en la fisionomía humana.
                            </Typography>

                        </Box>

                       

                        <Box sx={{
                            flex: 1,
                            minWidth: 280,
                            display: 'flex',
                            justifyContent: 'center'
                        }}>

                            <Box sx={{
                                width: { xs: 200, md: 260 },
                                height: { xs: 200, md: 260 },
                                borderRadius: '50%',
                                backgroundColor: '#261F18',
                                border: '2px solid #AA7C49',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>

                                <Typography sx={{
                                    fontSize: { xs: 70, md: 90 },
                                    lineHeight: 1,
                                    color: '#CB9F6E',
                                    fontFamily: 'serif'
                                }}>
                                    𓆣
                                </Typography>

                                <Typography sx={{
                                    mt: 1,
                                    color: '#F8D6A6',
                                    fontFamily: 'serif',
                                    fontStyle: 'italic'
                                }}>
                                    1 pieza en exhibición
                                </Typography>

                            </Box>

                        </Box>

                    </Box>

                </Container>
            </Box>


           

            <Box sx={{
                backgroundColor: '#F6D09E',
                py: 5
            }}>
                <Container maxWidth="lg">

                 
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 2,
                        mb: 4
                    }}>
                        <Box sx={{
                            height: '1px',
                            flexGrow: 1,
                            backgroundColor: '#AA7C49'
                        }}/>

                        <Typography
                            variant="h4"
                            sx={{
                                fontSize: { xs: '1.6rem', md: '2.125rem' },
                                fontFamily: 'serif',
                                fontWeight: 'bold',
                                color: '#261F18'
                            }}
                        >
                            Pieza en Exhibición
                        </Typography>

                        <Box sx={{
                            height: '1px',
                            flexGrow: 1,
                            backgroundColor: '#AA7C49'
                        }}/>
                    </Box>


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
                            mb: 4
                        }}
                    >

                      

                        <Box sx={{
                            position: 'relative',
                            width: {
                                xs: '100%',
                                md: '45%'
                            }
                        }}>

                            <CardMedia
                                component="img"
                                image="/Retrato de chica hongo con sombrero moteado.png"
                                alt="Diseño de Personajes"
                                sx={{
                                    width: '100%',
                                    height: {
                                        xs: 240,
                                        md: '100%'
                                    },
                                    minHeight: {
                                        md: 380
                                    },
                                    objectFit: 'cover'
                                }}
                            />

                            

                        </Box>

                        <CardContent sx={{
                            flex: 1,
                            p: { xs: 2.5, md: 4 },
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center'
                        }}>

                            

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
                                Diseño de Personajes
                            </Typography>

                            <Typography sx={{
                                color: '#CB9F6E',
                                fontStyle: 'italic'
                            }}>
                                Del boceto al personaje final
                            </Typography>

                            <Typography sx={{
                                mt: 2,
                                color: '#F8D6A6'
                            }}>
                                Creación de personajes desde la silueta hasta el
                                diseño final, con rasgos y expresión propios.
                            </Typography>


                            <Box sx={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                mt: 3,
                                borderTop: '1px solid #AA7C49',
                                borderBottom: '1px solid #AA7C49'
                            }}>

                            <Box sx={{
                                flex: 1,
                                minWidth: 120,
                                py: 1.5
                            }}>
                                <Typography sx={{
                                    color: '#CB9F6E',
                                    fontSize: 12,
                                    letterSpacing: 2
                                }}>
                                    ENFOQUE
                                </Typography>

                                <Typography sx={{
                                    color: '#F8D6A6',
                                    fontFamily: 'serif'
                                }}>
                                    Personajes
                                </Typography>
                            </Box>

                            <Box sx={{
                                flex: 1,
                                minWidth: 120,
                                py: 1.5,
                                pl: { xs: 0, md: 2 },
                                borderLeft: { xs: 'none', md: '1px solid #AA7C49' }
                            }}>
                                <Typography sx={{
                                    color: '#CB9F6E',
                                    fontSize: 12,
                                    letterSpacing: 2
                                }}>
                                    BASE
                                </Typography>

                                <Typography sx={{
                                    color: '#F8D6A6',
                                    fontFamily: 'serif'
                                }}>
                                    Fisionomía humana
                                </Typography>
                            </Box>

                            <Box sx={{
                                flex: 1,
                                minWidth: 120,
                                py: 1.5,
                                pl: { xs: 0, md: 2 },
                                borderLeft: { xs: 'none', md: '1px solid #AA7C49' }
                            }}>
                                <Typography sx={{
                                    color: '#CB9F6E',
                                    fontSize: 12,
                                    letterSpacing: 2
                                }}>
                                    TÉCNICA
                                </Typography>

                                <Typography sx={{
                                    color: '#F8D6A6',
                                    fontFamily: 'serif'
                                }}>
                                    Ilustración
                                </Typography>
                            </Box>

                            </Box>


                            <Box sx={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: 1,
                                mt: 2
                            }}>

                            <Chip
                                label="Personajes"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#CB9F6E',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Silueta"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#CB9F6E',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Expresión"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#CB9F6E',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Concept art"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#CB9F6E',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            </Box>

                            

                        </CardContent>

                    </Card>


                </Container>
            </Box>

        </Box>

        <Footer/>
        </>
    )
}
export default Artistica