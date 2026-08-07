import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedCreateInput } from './defined-organization-instagram-feed-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedOrganizationInstagramFeedArgs {

    @Field(() => DefinedOrganizationInstagramFeedCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedCreateInput)
    data!: DefinedOrganizationInstagramFeedCreateInput;
}
