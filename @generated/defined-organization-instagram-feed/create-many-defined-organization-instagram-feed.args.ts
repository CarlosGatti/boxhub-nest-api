import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedCreateManyInput } from './defined-organization-instagram-feed-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedOrganizationInstagramFeedArgs {

    @Field(() => [DefinedOrganizationInstagramFeedCreateManyInput], {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedCreateManyInput)
    data!: Array<DefinedOrganizationInstagramFeedCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
