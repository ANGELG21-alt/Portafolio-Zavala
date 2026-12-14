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

import tres from '../assets/3.png'
import diez from '../assets/10.png'

function Programacion() {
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
                                EXPOSICIÓN · SALA I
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
                                    {' '}Programación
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
                                Lógica · Diseño · Solución
                            </Typography>

                            <Typography sx={{
                                mt: 3,
                                color: '#261F18'
                            }}>
                                Una muestra de proyectos donde la lógica y el diseño
                                se unen para resolver problemas reales, desde la idea
                                hasta un producto funcional.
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
                                    𓏞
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
                                image={tres}
                                alt="Sistema de Ferretería"
                                sx={{
                                    width: 'calc(100% - 32px)',
                                    height: {
                                        xs: 240,
                                        md: 'calc(100% - 32px)'
                                    },
                                    minHeight: {
                                        md: 348
                                    },
                                    objectFit: 'cover',
                                    borderRadius: 3,
                                    m: 2,
                                    boxSizing: 'border-box'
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
                                Sistema de Ferretería
                            </Typography>

                            <Typography sx={{
                                color: '#CB9F6E',
                                fontStyle: 'italic'
                            }}>
                                Control de inventario y ventas
                            </Typography>

                            <Typography sx={{
                                mt: 2,
                                color: '#F8D6A6'
                            }}>
                                Sistema web para administrar el catálogo, los proveedores,
                                las compras y las ventas de una ferretería. Cada venta se
                                confirma en una sola transacción que descuenta existencias,
                                avisa cuando un producto llega a su stock mínimo y queda
                                registrada en una bitácora, con acceso por roles de
                                administrador y vendedor.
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
                                    AÑO
                                </Typography>

                                <Typography sx={{
                                    color: '#F8D6A6',
                                    fontFamily: 'serif'
                                }}>
                                    2025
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
                                    TECNOLOGÍAS
                                </Typography>

                                <Typography sx={{
                                    color: '#F8D6A6',
                                    fontFamily: 'serif'
                                }}>
                                    PHP · MySQL · JS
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
                                    ROL
                                </Typography>

                                <Typography sx={{
                                    color: '#F8D6A6',
                                    fontFamily: 'serif'
                                }}>
                                    Desarrollo completo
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
                                label="PHP"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#CB9F6E',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="MySQL"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#CB9F6E',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="JavaScript"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#CB9F6E',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Arquitectura en capas"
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
                                image={diez}
                                alt="Portafolio Interactivo"
                                sx={{
                                    width: 'calc(100% - 32px)',
                                    height: {
                                        xs: 240,
                                        md: 'calc(100% - 32px)'
                                    },
                                    minHeight: {
                                        md: 348
                                    },
                                    objectFit: 'cover',
                                    borderRadius: 3,
                                    m: 2,
                                    boxSizing: 'border-box'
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
                                    color: '#261F18',
                                    mt: 1
                                }}
                            >
                                Portafolio Interactivo
                            </Typography>

                            <Typography sx={{
                                color: '#805522',
                                fontStyle: 'italic'
                            }}>
                                Sitio web personal
                            </Typography>

                            <Typography sx={{
                                mt: 2,
                                color: '#261F18'
                            }}>
                                Diseño y desarrollo de este mismo sitio: una página
                                responsiva con identidad visual propia, construida
                                con componentes reutilizables.
                            </Typography>

                            {/* Ficha tecnica */}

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
                                    AÑO
                                </Typography>

                                <Typography sx={{
                                    color: '#261F18',
                                    fontFamily: 'serif'
                                }}>
                                    2026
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
                                    TECNOLOGÍAS
                                </Typography>

                                <Typography sx={{
                                    color: '#261F18',
                                    fontFamily: 'serif'
                                }}>
                                    React · MUI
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
                                    ROL
                                </Typography>

                                <Typography sx={{
                                    color: '#261F18',
                                    fontFamily: 'serif'
                                }}>
                                    Diseño y desarrollo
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
                                label="React"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#805522',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Material UI"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#805522',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Diseño UI"
                                size="small"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#805522',
                                    border: '1px solid #AA7C49',
                                    borderRadius: 2
                                }}
                            />

                            <Chip
                                label="Responsivo"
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
    )} 
    export default Programacion