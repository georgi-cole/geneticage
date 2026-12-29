package xyz.kolequant.geneticage;

import android.graphics.Color;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "GeneticAgeSystemBars")
public class GeneticAgeSystemBars extends Plugin {
    @PluginMethod
    public void setPalette(PluginCall call) {
        String color = call.getString("color");
        Boolean light = call.getBoolean("light");
        if (color == null || !color.matches("#[0-9a-fA-F]{6}") || light == null) {
            call.reject("An opaque hex color and a light palette flag are required.");
            return;
        }
        int parsedColor = Color.parseColor(color);
        MainActivity activity = (MainActivity) getActivity();
        activity.runOnUiThread(() -> {
            activity.setSystemBarPalette(parsedColor, light);
            call.resolve();
        });
    }
}
