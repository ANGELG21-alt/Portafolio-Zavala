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
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import ScienceIcon from '@mui/icons-material/Science';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import Footer from '../components/Footer';

function Tanatopraxia() {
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
                                EXPOSICIÓN · SALA II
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
                                Área de
                                <Box component="span"
                                    sx={{ color: '#AA7C49' }}>
                                    {' '}Tanatopraxia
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
                                Respeto · Responsabilidad · Conocimiento
                            </Typography>

                            <Typography sx={{
                                mt: 3,
                                color: '#261F18'
                            }}>
                                Tres años de formación en el cuidado, la conservación
                                y la presentación digna del cuerpo humano, siempre con
                                respeto hacia la persona y su familia.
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
                                    𓋹
                                </Typography>

                                <Typography sx={{
                                    mt: 1,
                                    color: '#F8D6A6',
                                    fontFamily: 'serif',
                                    fontStyle: 'italic'
                                }}>
                                    2 piezas en exhibición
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
                            Piezas en Exhibición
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
                                image="/Inyección de embalsamamiento con lirios.png"
                                alt="Técnicas de Inyección"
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
                                Técnicas de Inyección
                            </Typography>

                            <Typography sx={{
                                color: '#CB9F6E',
                                fontStyle: 'italic'
                            }}>
                                Conservación arterial
                            </Typography>

                            <Typography sx={{
                                mt: 2,
                                color: '#F8D6A6'
                            }}>
                                Manejo de diferentes técnicas de inyección arterial, de
                                punto único, de punto múltiple y por zonas, para distribuir
                                de forma uniforme la solución conservadora. El método se
                                elige según las condiciones de cada caso, siempre con
                                protocolos de bioseguridad.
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
                                    Conservación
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
                                    MÉTODOS
                                </Typography>

                                <Typography sx={{
                                    color: '#F8D6A6',
                                    fontFamily: 'serif'
                                }}>
                                    Punto único · Múltiple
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
                                    ENTORNO
                                </Typography>

                                <Typography sx={{
                                    color: '#F8D6A6',
                                    fontFamily: 'serif'
                                }}>
                                    Práctica supervisada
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
                                label="Inyección arterial"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#CB9F6E',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Soluciones conservadoras"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#CB9F6E',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Bioseguridad"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#CB9F6E',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Protocolos"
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
                                image="/Restauración Facial con Modelado de Cera.png"
                                alt="Técnicas de Reconstrucción"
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

                            <Typography sx={{
                                color: '#805522',
                                letterSpacing: 3,
                                fontSize: 13,
                                fontWeight: 'bold'
                            }}>
                                PIEZA 02
                            </Typography>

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
                                Técnicas de Reconstrucción
                            </Typography>

                            <Typography sx={{
                                color: '#805522',
                                fontStyle: 'italic'
                            }}>
                                Restauración y presentación
                            </Typography>

                            <Typography sx={{
                                mt: 2,
                                color: '#261F18'
                            }}>
                                Manejo de técnicas de reconstrucción y restauración para
                                devolver al rostro una apariencia natural, con ceras de
                                modelado, suturas y cosmética funeraria, para que la
                                familia pueda despedirse con serenidad.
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
                                    color: '#805522',
                                    fontSize: 12,
                                    letterSpacing: 2
                                }}>
                                    ENFOQUE
                                </Typography>

                                <Typography sx={{
                                    color: '#261F18',
                                    fontFamily: 'serif'
                                }}>
                                    Restauración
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
                                    color: '#805522',
                                    fontSize: 12,
                                    letterSpacing: 2
                                }}>
                                    MATERIALES
                                </Typography>

                                <Typography sx={{
                                    color: '#261F18',
                                    fontFamily: 'serif'
                                }}>
                                    Ceras · Cosmética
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
                                    color: '#805522',
                                    fontSize: 12,
                                    letterSpacing: 2
                                }}>
                                    ENTORNO
                                </Typography>

                                <Typography sx={{
                                    color: '#261F18',
                                    fontFamily: 'serif'
                                }}>
                                    Práctica supervisada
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
                                label="Reconstrucción facial"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#805522',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Modelado en cera"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#805522',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Tanatoestética"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#805522',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Cosmética"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#805522',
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
export default Tanatopraxia