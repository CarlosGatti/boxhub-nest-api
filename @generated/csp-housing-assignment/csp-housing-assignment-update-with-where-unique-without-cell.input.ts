import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentUpdateWithoutCellInput } from './csp-housing-assignment-update-without-cell.input';

@InputType()
export class CspHousingAssignmentUpdateWithWhereUniqueWithoutCellInput {

    @Field(() => CspHousingAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspHousingAssignmentUpdateWithoutCellInput, {nullable:false})
    @Type(() => CspHousingAssignmentUpdateWithoutCellInput)
    data!: CspHousingAssignmentUpdateWithoutCellInput;
}
