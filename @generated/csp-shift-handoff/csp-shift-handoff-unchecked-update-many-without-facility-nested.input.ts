import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffCreateWithoutFacilityInput } from './csp-shift-handoff-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffCreateOrConnectWithoutFacilityInput } from './csp-shift-handoff-create-or-connect-without-facility.input';
import { CspShiftHandoffUpsertWithWhereUniqueWithoutFacilityInput } from './csp-shift-handoff-upsert-with-where-unique-without-facility.input';
import { CspShiftHandoffCreateManyFacilityInputEnvelope } from './csp-shift-handoff-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';
import { CspShiftHandoffUpdateWithWhereUniqueWithoutFacilityInput } from './csp-shift-handoff-update-with-where-unique-without-facility.input';
import { CspShiftHandoffUpdateManyWithWhereWithoutFacilityInput } from './csp-shift-handoff-update-many-with-where-without-facility.input';
import { CspShiftHandoffScalarWhereInput } from './csp-shift-handoff-scalar-where.input';

@InputType()
export class CspShiftHandoffUncheckedUpdateManyWithoutFacilityNestedInput {

    @Field(() => [CspShiftHandoffCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspShiftHandoffCreateWithoutFacilityInput)
    create?: Array<CspShiftHandoffCreateWithoutFacilityInput>;

    @Field(() => [CspShiftHandoffCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspShiftHandoffCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspShiftHandoffCreateOrConnectWithoutFacilityInput>;

    @Field(() => [CspShiftHandoffUpsertWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspShiftHandoffUpsertWithWhereUniqueWithoutFacilityInput)
    upsert?: Array<CspShiftHandoffUpsertWithWhereUniqueWithoutFacilityInput>;

    @Field(() => CspShiftHandoffCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspShiftHandoffCreateManyFacilityInputEnvelope)
    createMany?: CspShiftHandoffCreateManyFacilityInputEnvelope;

    @Field(() => [CspShiftHandoffWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>>;

    @Field(() => [CspShiftHandoffWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>>;

    @Field(() => [CspShiftHandoffWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>>;

    @Field(() => [CspShiftHandoffWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>>;

    @Field(() => [CspShiftHandoffUpdateWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspShiftHandoffUpdateWithWhereUniqueWithoutFacilityInput)
    update?: Array<CspShiftHandoffUpdateWithWhereUniqueWithoutFacilityInput>;

    @Field(() => [CspShiftHandoffUpdateManyWithWhereWithoutFacilityInput], {nullable:true})
    @Type(() => CspShiftHandoffUpdateManyWithWhereWithoutFacilityInput)
    updateMany?: Array<CspShiftHandoffUpdateManyWithWhereWithoutFacilityInput>;

    @Field(() => [CspShiftHandoffScalarWhereInput], {nullable:true})
    @Type(() => CspShiftHandoffScalarWhereInput)
    deleteMany?: Array<CspShiftHandoffScalarWhereInput>;
}
