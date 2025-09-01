import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {useBlockProps, InspectorControls, InnerBlocks} from '@wordpress/block-editor';
import {PanelBody, SelectControl} from '@wordpress/components';
import {useSelect} from '@wordpress/data';

registerBlockType('kd/filtered-post-type', {
	apiVersion: 2,
	title: 'Filtered Post Type',
	category: 'widgets',
	attributes: {
		postType: {
			type: 'string',
			default: 'post',
		},
	},
	edit: ({attributes, setAttributes}) => {
		const blockProps = useBlockProps();
		const {postType} = attributes;
		const posts = useSelect((select) => {
			return select('core').getEntityRecords('postType', postType, {
				per_page: '10',
			});
		}, [postType]);
		// Fetch available post types
		const postTypes = useSelect((select) => {
			return select('core').getPostTypes({per_page: -1});
		}, []);
		const postTypeOptions = postTypes && postTypes.map((type) => ({
			label: type.name,
			value: type.slug,
		})).filter((type) => type.value !== 'attachment'); // Exclude 'attachment' post type
		return (
			<div {...blockProps}>
				<InspectorControls>
					<PanelBody title="Query Settings">
						<SelectControl
							label="Post Type"
							value={postType}
							options={postTypeOptions}
							onChange={(value) => setAttributes({postType: value})}
						/>
					</PanelBody>
				</InspectorControls>
				<ul>
					<h2>Filtered Post Type</h2>
					{posts && posts.map((post) => (
						<li key={post.id}>{post.title.rendered}</li>
					))}
				</ul>
			</div>
		);
	},
	save: () => <InnerBlocks.Content/> // Dynamic block, rendered in PHP.
});
