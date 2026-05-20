import { AppBar, Button, Toolbar, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <AppBar position="sticky">
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                <Button component={Link} to="/" color="inherit">
                    <Typography variant="h6">Meal Explorer</Typography>
                </Button>

                <div>
                    <Button component={Link} to="/" color="inherit">Home</Button>
                    <Button component={Link} to="/meals" color="inherit">Meals</Button>
                    <Button component={Link} to="/about-project" color="inherit">About Project</Button>
                </div>
            </Toolbar>
        </AppBar>
    )
}

export default Header;