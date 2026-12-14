import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AppBar, Box, Button, Container, IconButton, Menu, MenuItem, Toolbar, Typography } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'

import anubis from '../assets/anubis.png'

function NavBar() {

    const [menu, setMenu] = useState(null)

    return (
        <AppBar position='static' elevation={0} sx={{backgroundColor: '#261F18',
                    color: '#F8D6A6',
                    borderBottom: '2px solid #AA7C49'}}>
            <Container maxWidth='lg'>
                <Toolbar disableGutters>

                    <Box
                        component={NavLink}
                        to="/"
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            flexGrow: 1,
                            gap: 1,
                            textDecoration: 'none'
                        }}
                    >
                        <Box component="img" src={anubis} alt="Anubis"
                            sx={{
                                width: { xs: 60, md: 100 },
                                height: { xs: 60, md: 100 },
                                objectFit: 'contain'
                            }}
                        />

                        <Typography
                            variant='h6'
                            sx={{
                                fontWeight: 'bold',
                                lineHeight: 1,
                                color: '#F8D6A6',
                                fontFamily: '"Times New Roman", times, serif'
                            }}
                        >
                            Portafolio
                            <br />
                            Zavala
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: { xs: 'none', md: 'flex' },
                            alignItems: 'center',
                            gap: 1
                        }}
                    >
                        <Button
                            component={NavLink}
                            to="/"
                            end
                            sx={{
                                color: '#F8D6A6',
                                textTransform: 'none',
                                borderRadius: 0,
                                borderBottom: '2px solid transparent',
                                fontFamily: '"Times New Roman", times, serif',
                                '&:hover': {
                                    color: '#CB9F6E',
                                    backgroundColor: 'transparent'
                                },
                                '&.active': {
                                    borderBottom: '2px solid #AA7C49'
                                }
                            }}
                        >
                            Inicio
                        </Button>

                        <Button
                            component={NavLink}
                            to="/programacion"
                            sx={{
                                color: '#F8D6A6',
                                textTransform: 'none',
                                borderRadius: 0,
                                borderBottom: '2px solid transparent',
                                fontFamily: '"Times New Roman", times, serif',
                                '&:hover': {
                                    color: '#CB9F6E',
                                    backgroundColor: 'transparent'
                                },
                                '&.active': {
                                    borderBottom: '2px solid #AA7C49'
                                }
                            }}
                        >
                            Programación
                        </Button>

                        <Button
                            component={NavLink}
                            to="/tanatopraxia"
                            sx={{
                                color: '#F8D6A6',
                                textTransform: 'none',
                                borderRadius: 0,
                                borderBottom: '2px solid transparent',
                                fontFamily: '"Times New Roman", times, serif',
                                '&:hover': {
                                    color: '#CB9F6E',
                                    backgroundColor: 'transparent'
                                },
                                '&.active': {
                                    borderBottom: '2px solid #AA7C49'
                                }
                            }}
                        >
                            Tanatopraxia
                        </Button>

                        <Button
                            component={NavLink}
                            to="/artistica"
                            sx={{
                                color: '#F8D6A6',
                                textTransform: 'none',
                                borderRadius: 0,
                                borderBottom: '2px solid transparent',
                                fontFamily: '"Times New Roman", times, serif',
                                '&:hover': {
                                    color: '#CB9F6E',
                                    backgroundColor: 'transparent'
                                },
                                '&.active': {
                                    borderBottom: '2px solid #AA7C49'
                                }
                            }}
                        >
                            Arte y dibujo
                        </Button>

                        <Button
                            component={NavLink}
                            to="/Contacto"
                            variant='contained'
                            sx={{
                                ml: 2,
                                backgroundColor: '#AA7C49',
                                color: '#1E1610',
                                textTransform: 'none',
                                borderRadius: 2,
                                fontWeight: 'bold',
                                border: '1px solid #CB9F6E',
                                fontFamily: '"Times New Roman", times, serif',
                                '&:hover': {
                                    backgroundColor: '#CB9F6E'
                                }
                            }}
                        >
                            Solicitar contacto
                        </Button>
                    </Box>

                    <IconButton
                        onClick={(e) => setMenu(e.currentTarget)}
                        sx={{
                            display: { xs: 'flex', md: 'none' },
                            color: '#F8D6A6'
                        }}
                    >
                        <MenuIcon />
                    </IconButton>

                    <Menu
                        anchorEl={menu}
                        open={Boolean(menu)}
                        onClose={() => setMenu(null)}
                        slotProps={{
                            paper: {
                                sx: {
                                    backgroundColor: '#261F18',
                                    border: '1px solid #AA7C49'
                                }
                            }
                        }}
                    >
                        <MenuItem
                            component={NavLink}
                            to="/"
                            end
                            onClick={() => setMenu(null)}
                            sx={{
                                color: '#F8D6A6',
                                fontFamily: '"Times New Roman", times, serif',
                                '&.active': {
                                    color: '#CB9F6E'
                                }
                            }}
                        >
                            Inicio
                        </MenuItem>

                        <MenuItem
                            component={NavLink}
                            to="/programacion"
                            onClick={() => setMenu(null)}
                            sx={{
                                color: '#F8D6A6',
                                fontFamily: '"Times New Roman", times, serif',
                                '&.active': {
                                    color: '#CB9F6E'
                                }
                            }}
                        >
                            Programación
                        </MenuItem>

                        <MenuItem
                            component={NavLink}
                            to="/tanatopraxia"
                            onClick={() => setMenu(null)}
                            sx={{
                                color: '#F8D6A6',
                                fontFamily: '"Times New Roman", times, serif',
                                '&.active': {
                                    color: '#CB9F6E'
                                }
                            }}
                        >
                            Tanatopraxia
                        </MenuItem>

                        <MenuItem
                            component={NavLink}
                            to="/artistica"
                            onClick={() => setMenu(null)}
                            sx={{
                                color: '#F8D6A6',
                                fontFamily: '"Times New Roman", times, serif',
                                '&.active': {
                                    color: '#CB9F6E'
                                }
                            }}
                        >
                            Arte y dibujo
                        </MenuItem>

                        <MenuItem
                            component={NavLink}
                            to="/Contacto"
                            onClick={() => setMenu(null)}
                            sx={{
                                color: '#F8D6A6',
                                fontFamily: '"Times New Roman", times, serif',
                                '&.active': {
                                    color: '#CB9F6E'
                                }
                            }}
                        >
                            Solicitar contacto
                        </MenuItem>
                    </Menu>

                </Toolbar>
            </Container>
        </AppBar>
    )

}
export default NavBar