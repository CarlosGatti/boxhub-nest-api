import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentUpdateWithoutInmateInput } from './csp-housing-assignment-update-without-inmate.input';
import { CspHousingAssignmentCreateWithoutInmateInput } from './csp-housing-assignment-create-without-inmate.input';

@InputType()
export class CspHousingAssignmentUpsertWithWhereUniqueWithoutInmateInput {

    @Field(() => CspHousingAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspHousingAssignmentUpdateWithoutInmateInput, {nullable:false})
    @Type(() => CspHousingAssignmentUpdateWithoutInmateInput)
    update!: CspHousingAssignmentUpdateWithoutInmateInput;

    @Field(() => CspHousingAssignmentCreateWithoutInmateInput, {nullable:false})
    @Type(() => CspHousingAssignmentCreateWithoutInmateInput)
    create!: CspHousingAssignmentCreateWithoutInmateInput;
}
