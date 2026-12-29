package xyz.kolequant.geneticage;

import android.content.res.Configuration;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import androidx.core.graphics.ColorUtils;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private int barColor = 0xff131012;
    private boolean lightPalette;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(GeneticAgeSystemBars.class);
        super.onCreate(savedInstanceState);
        getWindow().getDecorView().post(this::applySystemBars);
    }

    @Override
    public void onConfigurationChanged(Configuration configuration) {
        super.onConfigurationChanged(configuration);
        applySystemBars();
    }

    void setSystemBarPalette(int color, boolean light) {
        barColor = color;
        lightPalette = light;
        applySystemBars();
    }

    @SuppressWarnings("deprecation") // Android 14 and earlier use native bar colors.
    private void applySystemBars() {
        Window window = getWindow();
        View decor = window.getDecorView();
        // Capacitor pads the decor itself on older WebViews and lets newer ones draw into the insets.
        decor.setBackgroundColor(barColor);
        if (Build.VERSION.SDK_INT < 35) {
            window.setStatusBarColor(barColor);
            // Android 7 only supports light navigation icons.
            int navigationColor = Build.VERSION.SDK_INT < 26 && lightPalette
                ? ColorUtils.blendARGB(barColor, Color.BLACK, 0.75f)
                : barColor;
            window.setNavigationBarColor(navigationColor);
        }
        if (Build.VERSION.SDK_INT >= 29) {
            window.setStatusBarContrastEnforced(false);
            window.setNavigationBarContrastEnforced(false);
        }
        WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(window, decor);
        controller.setAppearanceLightStatusBars(lightPalette);
        controller.setAppearanceLightNavigationBars(lightPalette);
    }
}
