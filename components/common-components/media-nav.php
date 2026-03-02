  <!-- MEDIA NAV -->
    <div class="media-nav media-nav-container">
      <?php wp_nav_menu( array( 'theme_location' => 'media-menu' ) ); ?>
      <?php
        $materials = get_field('materials', '247');
        $materials_headshot = $materials['headshot'];
        $materials_resume = $materials['resume'];
        $materials_press_kit = $materials['press_kit'];
      ?>
      <?php if($materials_headshot || $materials_press_kit): ?>
        <h5 class="media-nav-download-title">Press Materials</h5>
        <div class="buttons download">
          <div class="menu">
            <?php if($materials_headshot): ?>
              <li>
                <a href="<?php echo $materials_headshot; ?>" target="_blank">
                  Headshot
                </a>
              </li>
            <?php endif; ?>
            <?php if($materials_resume): ?>
              <li>
                <a href="<?php echo $materials_resume; ?>" target="_blank">
                Resume
                </a>
              </li>
            <?php endif; ?>
            <?php if($materials_press_kit): ?>
              <li>
                <a href="<?php echo $materials_press_kit; ?>" target="_blank">
                  Press Kit
                </a>
              </li>
            <?php endif; ?>
          </div>
        </div>
        <?php endif; ?>
      </div>
