package com.example.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable

private val JrsDarkColorScheme = darkColorScheme(
  primary = JrsCyan,
  onPrimary = ColorTokens.OnPrimary,
  secondary = JrsSapphire,
  onSecondary = JrsOnDark,
  tertiary = JrsViolet,
  background = JrsDeepBg,
  onBackground = JrsOnDark,
  surface = JrsSurface,
  onSurface = JrsOnDark,
  surfaceVariant = JrsSurfaceVariant,
  onSurfaceVariant = JrsMuted,
  outline = JrsOutline,
)

private object ColorTokens {
  val OnPrimary = androidx.compose.ui.graphics.Color(0xFF031018)
}

@Composable
fun MyApplicationTheme(
  content: @Composable () -> Unit,
) {
  MaterialTheme(
    colorScheme = JrsDarkColorScheme,
    typography = Typography,
    content = content,
  )
}
