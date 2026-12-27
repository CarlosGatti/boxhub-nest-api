import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingAssignmentCreateWithoutCellInput } from './csp-housing-assignment-create-without-cell.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentCreateOrConnectWithoutCellInput } from './csp-housing-assignment-create-or-connect-without-cell.input';
import { CspHousingAssignmentCreateManyCellInputEnvelope } from './csp-housing-assignment-create-many-cell-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';

@InputType()
export class CspHousingAssignmentUncheckedCreateNestedManyWithoutCellInput {

    @Field(() => [CspHousingAssignmentCreateWithoutCellInput], {nullable:true})
    @Type(() => CspHousingAssignmentCreateWithoutCellInput)
    create?: Array<CspHousingAssignmentCreateWithoutCellInput>;

    @Field(() => [CspHousingAssignmentCreateOrConnectWithoutCellInput], {nullable:true})
    @Type(() => CspHousingAssignmentCreateOrConnectWithoutCellInput)
    connectOrCreate?: Array<CspHousingAssignmentCreateOrConnectWithoutCellInput>;

    @Field(() => CspHousingAssignmentCreateManyCellInputEnvelope, {nullable:true})
    @Type(() => CspHousingAssignmentCreateManyCellInputEnvelope)
    createMany?: CspHousingAssignmentCreateManyCellInputEnvelope;

    @Field(() => [CspHousingAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>>;
}
