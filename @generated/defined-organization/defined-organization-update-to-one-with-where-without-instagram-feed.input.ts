import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationUpdateWithoutInstagramFeedInput } from './defined-organization-update-without-instagram-feed.input';

@InputType()
export class DefinedOrganizationUpdateToOneWithWhereWithoutInstagramFeedInput {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => DefinedOrganizationUpdateWithoutInstagramFeedInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutInstagramFeedInput)
    data!: DefinedOrganizationUpdateWithoutInstagramFeedInput;
}
