import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionWhereInput } from './defined-organization-form-submission-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormSubmissionOrderByWithRelationInput } from './defined-organization-form-submission-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormSubmissionWhereUniqueInput } from './defined-organization-form-submission-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionScalarFieldEnum } from './defined-organization-form-submission-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedOrganizationFormSubmissionOrThrowArgs {

    @Field(() => DefinedOrganizationFormSubmissionWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionWhereInput)
    where?: DefinedOrganizationFormSubmissionWhereInput;

    @Field(() => [DefinedOrganizationFormSubmissionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationFormSubmissionOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationFormSubmissionWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationFormSubmissionWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedOrganizationFormSubmissionScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedOrganizationFormSubmissionScalarFieldEnum>;
}
