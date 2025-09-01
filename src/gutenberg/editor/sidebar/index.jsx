import * as React from 'react';
import {registerPlugin} from '@wordpress/plugins';
import {PluginDocumentSettingPanel} from '@wordpress/edit-post';
import {MediaUpload, MediaUploadCheck} from '@wordpress/block-editor';
import {Button} from '@wordpress/components';
import {withSelect, withDispatch} from '@wordpress/data';
import {compose} from '@wordpress/compose';

// Define the meta box component with both desktop and mobile background images
const CustomBackgroundImageMeta = ({
	postType, desktopBackgroundImage, mobileBackgroundImage,
	setDesktopBackground, setMobileBackground
}) => {
	// List of post types where the control should be shown
	const allowedPostTypes = ['page', 'proposals', 'our-services'];
	// Only render the panel if the current post type is in the allowed list
	if (!allowedPostTypes.includes(postType)) {
		return null;
	}
	return (
		<PluginDocumentSettingPanel
			name="custom-background-image"
			title="Background Images"
			className="custom-background-image"
		>
			<div className="custom-background-image-control">
				<h4>Desktop Background Image</h4>
				{desktopBackgroundImage ? (
					<>
						<img src={desktopBackgroundImage} alt="Desktop Background" style={{maxWidth: '100%', height: '300px'}}/>
						<Button
							onClick={() => setDesktopBackground('')}
							isDestructive
							isSecondary
							style={{marginTop: '10px'}}
						>
							Remove Desktop Background Image
						</Button>
					</>
				) : (
					<p>No desktop image currently set.</p>
				)}
				<MediaUploadCheck>
					<MediaUpload
						onSelect={(media) => setDesktopBackground(media.url)}
						allowedTypes={['image']}
						value={desktopBackgroundImage}
						render={({open}) => (
							<Button onClick={open} isPrimary style={{marginTop: '10px'}}>
								{desktopBackgroundImage ?
									'Replace Desktop Background Image' : 'Set Desktop Background Image'}
							</Button>
						)}
					/>
				</MediaUploadCheck>
			</div>
			<hr/>
			<div className="custom-background-image-control">
				<h4>Mobile Background Image</h4>
				{mobileBackgroundImage ? (
					<>
						<img src={mobileBackgroundImage} alt="Mobile Background" style={{maxWidth: '100%', height: '300px'}}/>
						<Button
							onClick={() => setMobileBackground('')}
							isDestructive
							isSecondary
							style={{marginTop: '10px'}}
						>
							Remove Mobile Background Image
						</Button>
					</>
				) : (
					<p>No mobile image currently set.</p>
				)}
				<MediaUploadCheck>
					<MediaUpload
						onSelect={(media) => setMobileBackground(media.url)}
						allowedTypes={['image']}
						value={mobileBackgroundImage}
						render={({open}) => (
							<Button onClick={open} isPrimary style={{marginTop: '10px'}}>
								{mobileBackgroundImage ?
									'Replace Mobile Background Image' : 'Set Mobile Background Image'}
							</Button>
						)}
					/>
				</MediaUploadCheck>
			</div>
		</PluginDocumentSettingPanel>
	);
};

// Connect the component to the WordPress data layer
const mapStateToProps = (select) => {
	const meta = select('core/editor').getEditedPostAttribute('meta');
	const postType = select('core/editor').getCurrentPostType();
	return {
		postType,
		desktopBackgroundImage: meta ? meta['_custom_bg_image'] : '',
		mobileBackgroundImage: meta ? meta['_custom_mobile_bg_image'] : ''
	};
};

const mapDispatchToProps = (dispatch) => {
	return {
		setDesktopBackground: (image) => {
			dispatch('core/editor').editPost({meta: {_custom_bg_image: image}});
		},
		setMobileBackground: (image) => {
			dispatch('core/editor').editPost({meta: {_custom_mobile_bg_image: image}});
		}
	};
};

// Compose the component with data layer bindings
const EnhancedCustomBackgroundImageMeta = compose(
	withSelect(mapStateToProps),
	withDispatch(mapDispatchToProps)
)(CustomBackgroundImageMeta);

// Register the plugin in the Gutenberg editor
registerPlugin('custom-background-image-meta', {
	render: EnhancedCustomBackgroundImageMeta,
});
