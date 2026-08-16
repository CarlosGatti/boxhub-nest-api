import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutFormDefinitionsInput } from './defined-organization-create-without-form-definitions.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutFormDefinitionsInput } from './defined-organization-create-or-connect-without-form-definitions.input';
import { DefinedOrganizationUpsertWithoutFormDefinitionsInput } from './defined-organization-upsert-without-form-definitions.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { DefinedOrganizationUpdateToOneWithWhereWithoutFormDefinitionsInput } from './defined-organization-update-to-one-with-where-without-form-definitions.input';

@InputType()
export class DefinedOrganizationUpdateOneRequiredWithoutFormDefinitionsNestedInput {

    @Field(() => DefinedOrganizationCreateWithoutFormDefinitionsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutFormDefinitionsInput)
    create?: DefinedOrganizationCreateWithoutFormDefinitionsInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutFormDefinitionsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutFormDefinitionsInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutFormDefinitionsInput;

    @Field(() => DefinedOrganizationUpsertWithoutFormDefinitionsInput, {nullable:true})
    @Type(() => DefinedOrganizationUpsertWithoutFormDefinitionsInput)
    upsert?: DefinedOrganizationUpsertWithoutFormDefinitionsInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationUpdateToOneWithWhereWithoutFormDefinitionsInput, {nullable:true})
    @Type(() => DefinedOrganizationUpdateToOneWithWhereWithoutFormDefinitionsInput)
    update?: DefinedOrganizationUpdateToOneWithWhereWithoutFormDefinitionsInput;
}
