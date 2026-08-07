import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateWithoutInstagramFeedInput } from './defined-organization-update-without-instagram-feed.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutInstagramFeedInput } from './defined-organization-create-without-instagram-feed.input';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@InputType()
export class DefinedOrganizationUpsertWithoutInstagramFeedInput {

    @Field(() => DefinedOrganizationUpdateWithoutInstagramFeedInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutInstagramFeedInput)
    update!: DefinedOrganizationUpdateWithoutInstagramFeedInput;

    @Field(() => DefinedOrganizationCreateWithoutInstagramFeedInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutInstagramFeedInput)
    create!: DefinedOrganizationCreateWithoutInstagramFeedInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
