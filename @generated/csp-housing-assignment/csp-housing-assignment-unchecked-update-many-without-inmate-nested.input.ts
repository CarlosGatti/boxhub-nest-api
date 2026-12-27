import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingAssignmentCreateWithoutInmateInput } from './csp-housing-assignment-create-without-inmate.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentCreateOrConnectWithoutInmateInput } from './csp-housing-assignment-create-or-connect-without-inmate.input';
import { CspHousingAssignmentUpsertWithWhereUniqueWithoutInmateInput } from './csp-housing-assignment-upsert-with-where-unique-without-inmate.input';
import { CspHousingAssignmentCreateManyInmateInputEnvelope } from './csp-housing-assignment-create-many-inmate-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';
import { CspHousingAssignmentUpdateWithWhereUniqueWithoutInmateInput } from './csp-housing-assignment-update-with-where-unique-without-inmate.input';
import { CspHousingAssignmentUpdateManyWithWhereWithoutInmateInput } from './csp-housing-assignment-update-many-with-where-without-inmate.input';
import { CspHousingAssignmentScalarWhereInput } from './csp-housing-assignment-scalar-where.input';

@InputType()
export class CspHousingAssignmentUncheckedUpdateManyWithoutInmateNestedInput {

    @Field(() => [CspHousingAssignmentCreateWithoutInmateInput], {nullable:true})
    @Type(() => CspHousingAssignmentCreateWithoutInmateInput)
    create?: Array<CspHousingAssignmentCreateWithoutInmateInput>;

    @Field(() => [CspHousingAssignmentCreateOrConnectWithoutInmateInput], {nullable:true})
    @Type(() => CspHousingAssignmentCreateOrConnectWithoutInmateInput)
    connectOrCreate?: Array<CspHousingAssignmentCreateOrConnectWithoutInmateInput>;

    @Field(() => [CspHousingAssignmentUpsertWithWhereUniqueWithoutInmateInput], {nullable:true})
    @Type(() => CspHousingAssignmentUpsertWithWhereUniqueWithoutInmateInput)
    upsert?: Array<CspHousingAssignmentUpsertWithWhereUniqueWithoutInmateInput>;

    @Field(() => CspHousingAssignmentCreateManyInmateInputEnvelope, {nullable:true})
    @Type(() => CspHousingAssignmentCreateManyInmateInputEnvelope)
    createMany?: CspHousingAssignmentCreateManyInmateInputEnvelope;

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

    @Field(() => [CspHousingAssignmentUpdateWithWhereUniqueWithoutInmateInput], {nullable:true})
    @Type(() => CspHousingAssignmentUpdateWithWhereUniqueWithoutInmateInput)
    update?: Array<CspHousingAssignmentUpdateWithWhereUniqueWithoutInmateInput>;

    @Field(() => [CspHousingAssignmentUpdateManyWithWhereWithoutInmateInput], {nullable:true})
    @Type(() => CspHousingAssignmentUpdateManyWithWhereWithoutInmateInput)
    updateMany?: Array<CspHousingAssignmentUpdateManyWithWhereWithoutInmateInput>;

    @Field(() => [CspHousingAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspHousingAssignmentScalarWhereInput)
    deleteMany?: Array<CspHousingAssignmentScalarWhereInput>;
}
