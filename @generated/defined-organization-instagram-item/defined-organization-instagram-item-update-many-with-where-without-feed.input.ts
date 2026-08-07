import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemScalarWhereInput } from './defined-organization-instagram-item-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramItemUpdateManyMutationInput } from './defined-organization-instagram-item-update-many-mutation.input';

@InputType()
export class DefinedOrganizationInstagramItemUpdateManyWithWhereWithoutFeedInput {

    @Field(() => DefinedOrganizationInstagramItemScalarWhereInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemScalarWhereInput)
    where!: DefinedOrganizationInstagramItemScalarWhereInput;

    @Field(() => DefinedOrganizationInstagramItemUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemUpdateManyMutationInput)
    data!: DefinedOrganizationInstagramItemUpdateManyMutationInput;
}
