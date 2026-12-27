import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentUpdateWithoutVerifiedByInput } from './csp-housing-assignment-update-without-verified-by.input';
import { CspHousingAssignmentCreateWithoutVerifiedByInput } from './csp-housing-assignment-create-without-verified-by.input';

@InputType()
export class CspHousingAssignmentUpsertWithWhereUniqueWithoutVerifiedByInput {

    @Field(() => CspHousingAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspHousingAssignmentUpdateWithoutVerifiedByInput, {nullable:false})
    @Type(() => CspHousingAssignmentUpdateWithoutVerifiedByInput)
    update!: CspHousingAssignmentUpdateWithoutVerifiedByInput;

    @Field(() => CspHousingAssignmentCreateWithoutVerifiedByInput, {nullable:false})
    @Type(() => CspHousingAssignmentCreateWithoutVerifiedByInput)
    create!: CspHousingAssignmentCreateWithoutVerifiedByInput;
}
