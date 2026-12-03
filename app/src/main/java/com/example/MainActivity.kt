package com.example

import android.annotation.SuppressLint
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.CloudUpload
import androidx.compose.material.icons.outlined.Language
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Language
import androidx.compose.material.icons.rounded.Public
import androidx.compose.material.icons.rounded.RocketLaunch
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import com.example.ui.theme.MyApplicationTheme

class MainActivity : ComponentActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    enableEdgeToEdge()
    setContent {
      MyApplicationTheme {
        JrsHubScreen()
      }
    }
  }
}

@Composable
private fun JrsHubScreen() {
  var selectedTab by rememberSaveable { mutableIntStateOf(0) }
  var webViewRef by remember { mutableStateOf<WebView?>(null) }

  BackHandler(enabled = selectedTab == 0 && (webViewRef?.canGoBack() == true)) {
    webViewRef?.goBack()
  }

  BackHandler(enabled = selectedTab == 1) {
    selectedTab = 0
  }

  Scaffold(
    modifier = Modifier
      .fillMaxSize()
      .background(MaterialTheme.colorScheme.background),
    containerColor = MaterialTheme.colorScheme.background,
    contentWindowInsets = WindowInsets.safeDrawing,
    bottomBar = {
      NavigationBar(
        containerColor = MaterialTheme.colorScheme.surface,
        tonalElevation = 0.dp,
      ) {
        NavigationBarItem(
          selected = selectedTab == 0,
          onClick = { selectedTab = 0 },
          modifier = Modifier.testTag("nav_website_preview"),
          icon = {
            Icon(
              imageVector = if (selectedTab == 0) Icons.Rounded.Language else Icons.Outlined.Language,
              contentDescription = stringResource(R.string.tab_website_preview),
            )
          },
          label = { Text(stringResource(R.string.tab_website_preview)) },
          colors = NavigationBarItemDefaults.colors(
            selectedIconColor = MaterialTheme.colorScheme.onPrimary,
            selectedTextColor = MaterialTheme.colorScheme.primary,
            indicatorColor = MaterialTheme.colorScheme.primary,
            unselectedIconColor = MaterialTheme.colorScheme.onSurfaceVariant,
            unselectedTextColor = MaterialTheme.colorScheme.onSurfaceVariant,
          ),
        )
        NavigationBarItem(
          selected = selectedTab == 1,
          onClick = { selectedTab = 1 },
          modifier = Modifier.testTag("nav_github_guide"),
          icon = {
            Icon(
              imageVector = if (selectedTab == 1) Icons.Rounded.RocketLaunch else Icons.Outlined.CloudUpload,
              contentDescription = stringResource(R.string.tab_github_guide),
            )
          },
          label = { Text(stringResource(R.string.tab_github_guide)) },
          colors = NavigationBarItemDefaults.colors(
            selectedIconColor = MaterialTheme.colorScheme.onPrimary,
            selectedTextColor = MaterialTheme.colorScheme.primary,
            indicatorColor = MaterialTheme.colorScheme.primary,
            unselectedIconColor = MaterialTheme.colorScheme.onSurfaceVariant,
            unselectedTextColor = MaterialTheme.colorScheme.onSurfaceVariant,
          ),
        )
      }
    },
  ) { innerPadding ->
    Box(
      modifier = Modifier
        .fillMaxSize()
        .padding(innerPadding),
    ) {
      if (selectedTab == 0) {
        WebsiteWebView(onWebViewReady = { webViewRef = it })
      } else {
        GitHubDeployGuide(onOpenWebsitePreview = { selectedTab = 0 })
      }
    }
  }
}

@SuppressLint("SetJavaScriptEnabled")
@Composable
private fun WebsiteWebView(onWebViewReady: (WebView) -> Unit) {
  val context = LocalContext.current
  AndroidView(
    modifier = Modifier
      .fillMaxSize()
      .testTag("jrs_website_webview"),
    factory = { ctx ->
      WebView(ctx).apply {
        setBackgroundColor(android.graphics.Color.parseColor("#050911"))
        settings.apply {
          javaScriptEnabled = true
          domStorageEnabled = true
          allowFileAccess = true
          mediaPlaybackRequiresUserGesture = false
          cacheMode = WebSettings.LOAD_DEFAULT
        }
        webChromeClient = WebChromeClient()
        webViewClient = object : WebViewClient() {
          override fun shouldOverrideUrlLoading(
            view: WebView?,
            request: WebResourceRequest?,
          ): Boolean {
            val url = request?.url?.toString() ?: return false
            if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("mailto:")) {
              runCatching {
                context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
              }
              return true
            }
            return false
          }
        }
        loadUrl("file:///android_asset/web/index.html")
        onWebViewReady(this)
      }
    },
  )
}

@Composable
private fun GitHubDeployGuide(onOpenWebsitePreview: () -> Unit) {
  val context = LocalContext.current

  LazyColumn(
    modifier = Modifier
      .fillMaxSize()
      .background(
        Brush.verticalGradient(
          listOf(
            MaterialTheme.colorScheme.background,
            MaterialTheme.colorScheme.surface,
          ),
        ),
      ),
    contentPadding = PaddingValues(20.dp),
    verticalArrangement = Arrangement.spacedBy(16.dp),
  ) {
    item {
      Card(
        shape = RoundedCornerShape(22.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
        modifier = Modifier
          .fillMaxWidth()
          .border(
            width = 1.dp,
            color = MaterialTheme.colorScheme.primary.copy(alpha = 0.35f),
            shape = RoundedCornerShape(22.dp),
          ),
      ) {
        Row(
          modifier = Modifier.padding(18.dp),
          verticalAlignment = Alignment.CenterVertically,
        ) {
          Image(
            painter = painterResource(id = R.drawable.jrs_app_icon),
            contentDescription = stringResource(R.string.cd_jrs_logo),
            modifier = Modifier
              .size(64.dp)
              .clip(RoundedCornerShape(16.dp)),
          )
          Spacer(modifier = Modifier.width(16.dp))
          Column {
            Text(
              text = stringResource(R.string.guide_title),
              style = MaterialTheme.typography.headlineSmall,
              color = MaterialTheme.colorScheme.onSurface,
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
              text = stringResource(R.string.guide_subtitle),
              style = MaterialTheme.typography.bodyMedium,
              color = MaterialTheme.colorScheme.primary,
            )
          }
        }
      }
    }

    item {
      ChecklistCard(
        title = "1. Push to GitHub & Enable Pages",
        items = listOf(
          "Use AI Studio's Push to GitHub menu to push the full project.",
          "Open GitHub Repo -> Settings -> Pages.",
          "Select GitHub Actions (uses .github/workflows/pages.yml) or Deploy from Branch (main / root).",
          "Root index.html, CSS, JS, screenshots, logo, sitemap.xml, and robots.txt are all included.",
        ),
      )
    }

    item {
      ChecklistCard(
        title = "2. Upload Your JRS Media Player APK",
        items = listOf(
          "Place your release APK at: releases/JRS-Media-Player-v1.0.0.apk",
          "Every Download APK button on the website automatically triggers direct APK download once uploaded.",
          "Package ID configured: com.jrs.mediaplayer (100% Free, Zero Ads, Offline).",
        ),
      )
    }

    item {
      ChecklistCard(
        title = "3. Developer & SEO Metadata Included",
        items = listOf(
          "Developer: Md Jakariya Hasan (Username: jakariya41jr / Jakariya)",
          "Official Website: https://jakariya41jr.xyz",
          "Full Open Graph, Twitter Card, JSON-LD SoftwareApplication & Person schema, sitemap.xml, and robots.txt.",
          "Interactive music animations, 5-Band EQ playground, bilingual EN/BN toggle, and screenshot lightbox.",
        ),
      )
    }

    item {
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(12.dp),
      ) {
        Button(
          onClick = onOpenWebsitePreview,
          modifier = Modifier
            .weight(1f)
            .height(50.dp)
            .testTag("btn_view_website"),
          colors = ButtonDefaults.buttonColors(
            containerColor = MaterialTheme.colorScheme.primary,
            contentColor = MaterialTheme.colorScheme.onPrimary,
          ),
        ) {
          Text("Open Website", fontWeight = FontWeight.Bold)
        }

        Button(
          onClick = {
            runCatching {
              context.startActivity(
                Intent(Intent.ACTION_VIEW, Uri.parse("https://jakariya41jr.xyz")),
              )
            }
          },
          modifier = Modifier
            .weight(1f)
            .height(50.dp)
            .testTag("btn_open_jakariya_xyz"),
          colors = ButtonDefaults.buttonColors(
            containerColor = MaterialTheme.colorScheme.secondary,
            contentColor = MaterialTheme.colorScheme.onSecondary,
          ),
        ) {
          Icon(Icons.Rounded.Public, contentDescription = null, modifier = Modifier.size(18.dp))
          Spacer(modifier = Modifier.width(6.dp))
          Text("jakariya41jr.xyz", fontWeight = FontWeight.Bold)
        }
      }
    }
  }
}

@Composable
private fun ChecklistCard(
  title: String,
  items: List<String>,
) {
  Card(
    shape = RoundedCornerShape(18.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
    modifier = Modifier
      .fillMaxWidth()
      .border(
        width = 1.dp,
        color = MaterialTheme.colorScheme.outline,
        shape = RoundedCornerShape(18.dp),
      ),
  ) {
    Column(
      modifier = Modifier.padding(18.dp),
      verticalArrangement = Arrangement.spacedBy(10.dp),
    ) {
      Text(
        text = title,
        style = MaterialTheme.typography.titleMedium,
        color = MaterialTheme.colorScheme.onSurface,
      )
      items.forEach { line ->
        Row(verticalAlignment = Alignment.Top) {
          Icon(
            imageVector = Icons.Rounded.CheckCircle,
            contentDescription = null,
            tint = MaterialTheme.colorScheme.primary,
            modifier = Modifier
              .padding(top = 2.dp)
              .size(18.dp),
          )
          Spacer(modifier = Modifier.width(10.dp))
          Text(
            text = line,
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
          )
        }
      }
    }
  }
}
