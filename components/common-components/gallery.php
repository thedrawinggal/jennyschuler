<div class="children-reveal gallery">
  <?php
  $images = get_field('gallery');
  $thumbnail_alignment = 'center';
  ?>

  <?php foreach( $images as $image ): 
    $thumbnail_alignment = $image['description'];
    ?>

      <div class="constrained-height columns one-third-width children-reveal-child gallery-item">
        <img src="<?php echo esc_url($image['sizes']['medium_large']); ?>" style="object-position: <?php echo $thumbnail_alignment; ?> center;" />
      </div>
      <div class="gallery-item-modal">
        <div class="gallery-modal-close">
          <img src="<?php echo get_template_directory_uri(); ?>/dist/images/close.svg"/>
        </div>
        <div class="gallery-image" id="image" >
          <img src="<?php echo esc_url($image['sizes']['2048x2048']); ?>" />
        </div>
        <?php ?>
          <div class="gallery-caption">
            <div class="gallery-caption-inner">
              <div class="caption">
                <?php echo esc_html($image['caption']); ?>
              </div>
              <div>
                <button class="gallery-prev">Prev</button>
                <button class="gallery-next">Next</button>
              </div>
            </div>
          </div>
        <?php //endif; ?>
      </div>

  <?php endforeach; ?>

</div>
