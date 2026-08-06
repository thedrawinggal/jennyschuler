
<header class="site-header <?php if(is_front_page()): echo 'banner'; else: echo 'solid'; endif;?>">
  <div class="site-header-content">

    <div class="site-header-logo">
      <a href="<?php echo esc_url( home_url( '/' ) ); ?>">
        <?php if(is_front_page()): ?>

        <?php else: ?>
          <img class="logo" src="<?php echo get_template_directory_uri(); ?>/dist/images/logo-bg.png"  />
          <img class="logo-xs" src="<?php echo get_template_directory_uri(); ?>/dist/images/logo-icon.png"  />
        <?php endif; ?>
      </a>
    </div>

    <div class="menu-icon menu-trigger">
      <img src="<?php echo get_template_directory_uri(); ?>/dist/images/menu-white.png" />
    </div>

  </div>
</header>

<nav class="site-menu">

<div class="blank menu-trigger"></div>

  <div class="menu-list">
    <div class="menu-list-content">

      <div class="close menu-trigger">
        <img src="<?php echo get_template_directory_uri(); ?>/dist/images/close.svg" />
      </div>

      <div class="columns">
        <div class="column col-50 divider">
          <div class="logo">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" title="<?php echo esc_html( get_bloginfo( 'name' ) ); ?>" rel="home">
              <img src="<?php echo get_template_directory_uri(); ?>/dist/images/logo-menu.png" />
            </a>
          </div>
          <div class="logo-xs">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" title="<?php echo esc_html( get_bloginfo( 'name' ) ); ?>" rel="home">
              <img src="<?php echo get_template_directory_uri(); ?>/dist/images/logo.png" />
            </a>
          </div>
        </div>
        <div class="column col-50 menu-main-menu-wrapper">
          <?php wp_nav_menu( array( 'theme_location' => 'main-menu' ) ); ?>

          <div class="menu-affiliate-wrapper">
            <h5>MEDIA</h5>
            <?php wp_nav_menu( array( 'theme_location' => 'secondary-menu' ) ); ?>
          </div>

          <div class="social-icons">
            <?php
            $youtube = cltv8_get_theme_option( 'social_youtube' );
            $instagram = cltv8_get_theme_option( 'social_instagram' );
            $facebook = cltv8_get_theme_option( 'social_facebook' );
            $tiktok = cltv8_get_theme_option( 'social_tiktok' );
            $twitter = cltv8_get_theme_option( 'social_twitter' );
            $soundcloud = cltv8_get_theme_option( 'social_soundcloud' );
            ?>
            <?php if($youtube): ?>
              <a href="<?php echo $youtube; ?>" target="_blank">
                <img class="youtube" src="<?php echo get_template_directory_uri(); ?>/dist/images/social-youtube.png" />
              </a>
            <?php endif; ?>

            <?php if($instagram): ?>
              <a href="<?php echo $instagram; ?>" target="_blank">
                <img class="instagram" src="<?php echo get_template_directory_uri(); ?>/dist/images/social-instagram.png" />
              </a>
            <?php endif; ?>

            <?php if($facebook): ?>
              <a href="<?php echo $facebook; ?>" target="_blank">
                <img class="facebook" src="<?php echo get_template_directory_uri(); ?>/dist/images/social-facebook.png" />
              </a>
            <?php endif; ?>

            <?php if($tiktok): ?>
              <a href="<?php echo $tiktok; ?>" target="_blank">
                <img class="tiktok" src="<?php echo get_template_directory_uri(); ?>/dist/images/social-tiktok.png" />
              </a>
            <?php endif; ?>

            <?php if($twitter): ?>
              <a href="<?php echo $twitter; ?>" target="_blank">
                <img class="twitter" src="<?php echo get_template_directory_uri(); ?>/dist/images/social-twitter.png" />
              </a>
            <?php endif; ?>

            <?php if($soundcloud): ?>
              <a href="<?php echo $soundcloud; ?>" target="_blank">
                <img class="soundcloud" src="<?php echo get_template_directory_uri(); ?>/dist/images/social-soundcloud.png" />
              </a>
            <?php endif; ?>
          </div>
        </div>
      </div>
    </div>
    <div class="menu-image">
      <img src="<?php echo get_template_directory_uri(); ?>/dist/images/menu-image.jpg" />
    </div>        

  </div>

</nav>
