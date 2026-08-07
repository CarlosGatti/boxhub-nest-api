import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemCreateManyInput } from './defined-organization-instagram-item-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedOrganizationInstagramItemArgs {

    @Field(() => [DefinedOrganizationInstagramItemCreateManyInput], {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemCreateManyInput)
    data!: Array<DefinedOrganizationInstagramItemCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
