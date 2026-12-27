import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingAssignmentCreateWithoutCellInput } from './csp-housing-assignment-create-without-cell.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentCreateOrConnectWithoutCellInput } from './csp-housing-assignment-create-or-connect-without-cell.input';
import { CspHousingAssignmentUpsertWithWhereUniqueWithoutCellInput } from './csp-housing-assignment-upsert-with-where-unique-without-cell.input';
import { CspHousingAssignmentCreateManyCellInputEnvelope } from './csp-housing-assignment-create-many-cell-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';
import { CspHousingAssignmentUpdateWithWhereUniqueWithoutCellInput } from './csp-housing-assignment-update-with-where-unique-without-cell.input';
import { CspHousingAssignmentUpdateManyWithWhereWithoutCellInput } from './csp-housing-assignment-update-many-with-where-without-cell.input';
import { CspHousingAssignmentScalarWhereInput } from './csp-housing-assignment-scalar-where.input';

@InputType()
export class CspHousingAssignmentUncheckedUpdateManyWithoutCellNestedInput {

    @Field(() => [CspHousingAssignmentCreateWithoutCellInput], {nullable:true})
    @Type(() => CspHousingAssignmentCreateWithoutCellInput)
    create?: Array<CspHousingAssignmentCreateWithoutCellInput>;

    @Field(() => [CspHousingAssignmentCreateOrConnectWithoutCellInput], {nullable:true})
    @Type(() => CspHousingAssignmentCreateOrConnectWithoutCellInput)
    connectOrCreate?: Array<CspHousingAssignmentCreateOrConnectWithoutCellInput>;

    @Field(() => [CspHousingAssignmentUpsertWithWhereUniqueWithoutCellInput], {nullable:true})
    @Type(() => CspHousingAssignmentUpsertWithWhereUniqueWithoutCellInput)
    upsert?: Array<CspHousingAssignmentUpsertWithWhereUniqueWithoutCellInput>;

    @Field(() => CspHousingAssignmentCreateManyCellInputEnvelope, {nullable:true})
    @Type(() => CspHousingAssignmentCreateManyCellInputEnvelope)
    createMany?: CspHousingAssignmentCreateManyCellInputEnvelope;

    @Field(() => [CspHousingAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspHousingAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspHousingAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspHousingAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspHousingAssignmentUpdateWithWhereUniqueWithoutCellInput], {nullable:true})
    @Type(() => CspHousingAssignmentUpdateWithWhereUniqueWithoutCellInput)
    update?: Array<CspHousingAssignmentUpdateWithWhereUniqueWithoutCellInput>;

    @Field(() => [CspHousingAssignmentUpdateManyWithWhereWithoutCellInput], {nullable:true})
    @Type(() => CspHousingAssignmentUpdateManyWithWhereWithoutCellInput)
    updateMany?: Array<CspHousingAssignmentUpdateManyWithWhereWithoutCellInput>;

    @Field(() => [CspHousingAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspHousingAssignmentScalarWhereInput)
    deleteMany?: Array<CspHousingAssignmentScalarWhereInput>;
}
