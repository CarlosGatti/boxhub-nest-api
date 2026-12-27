import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutFacilityInput } from './csp-porter-assignment-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutFacilityInput } from './csp-porter-assignment-create-or-connect-without-facility.input';
import { CspPorterAssignmentUpsertWithWhereUniqueWithoutFacilityInput } from './csp-porter-assignment-upsert-with-where-unique-without-facility.input';
import { CspPorterAssignmentCreateManyFacilityInputEnvelope } from './csp-porter-assignment-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { CspPorterAssignmentUpdateWithWhereUniqueWithoutFacilityInput } from './csp-porter-assignment-update-with-where-unique-without-facility.input';
import { CspPorterAssignmentUpdateManyWithWhereWithoutFacilityInput } from './csp-porter-assignment-update-many-with-where-without-facility.input';
import { CspPorterAssignmentScalarWhereInput } from './csp-porter-assignment-scalar-where.input';

@InputType()
export class CspPorterAssignmentUncheckedUpdateManyWithoutFacilityNestedInput {

    @Field(() => [CspPorterAssignmentCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutFacilityInput)
    create?: Array<CspPorterAssignmentCreateWithoutFacilityInput>;

    @Field(() => [CspPorterAssignmentCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspPorterAssignmentCreateOrConnectWithoutFacilityInput>;

    @Field(() => [CspPorterAssignmentUpsertWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpsertWithWhereUniqueWithoutFacilityInput)
    upsert?: Array<CspPorterAssignmentUpsertWithWhereUniqueWithoutFacilityInput>;

    @Field(() => CspPorterAssignmentCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentCreateManyFacilityInputEnvelope)
    createMany?: CspPorterAssignmentCreateManyFacilityInputEnvelope;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentUpdateWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpdateWithWhereUniqueWithoutFacilityInput)
    update?: Array<CspPorterAssignmentUpdateWithWhereUniqueWithoutFacilityInput>;

    @Field(() => [CspPorterAssignmentUpdateManyWithWhereWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpdateManyWithWhereWithoutFacilityInput)
    updateMany?: Array<CspPorterAssignmentUpdateManyWithWhereWithoutFacilityInput>;

    @Field(() => [CspPorterAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspPorterAssignmentScalarWhereInput)
    deleteMany?: Array<CspPorterAssignmentScalarWhereInput>;
}
