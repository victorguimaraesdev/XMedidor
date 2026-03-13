import { app, BrowserWindow, screen } from 'electron'
import path from 'path'

const createWindow = () => {

    const {width, height} = screen.getPrimaryDisplay().workAreaSize

    const window = new BrowserWindow({
        width: width,
        height: height,
        icon: path.join(app.getAppPath(), 'assets', 'icon.ico'),
        darkTheme: true,
        autoHideMenuBar: true,
    })

    const indexPath = path.join(app.getAppPath(), 'dist', 'index.html')

    window.loadFile(indexPath)

}

app.whenReady().then(createWindow)