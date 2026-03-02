<?php if( have_rows('button_repeater') ): ?>
  <div class="buttons">
    <?php while ( have_rows('button_repeater') ) : the_row();?>
      <?php
          $button = get_sub_field('button');
          //$button_color = get_sub_field('button_color');
      ?>
      <!-- BUTTON  -->
      <a href="<?php echo $button['url']; ?>" target="<?php echo $button['target']; ?>">
        <button class="sm">
          <?php echo $button['title']; ?>
        </button>
      </a>
    <?php endwhile; ?>
  </div>
<?php endif; ?>
