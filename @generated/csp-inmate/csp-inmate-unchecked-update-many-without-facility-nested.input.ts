import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateCreateWithoutFacilityInput } from './csp-inmate-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspInmateCreateOrConnectWithoutFacilityInput } from './csp-inmate-create-or-connect-without-facility.input';
import { CspInmateUpsertWithWhereUniqueWithoutFacilityInput } from './csp-inmate-upsert-with-where-unique-without-facility.input';
import { CspInmateCreateManyFacilityInputEnvelope } from './csp-inmate-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { CspInmateUpdateWithWhereUniqueWithoutFacilityInput } from './csp-inmate-update-with-where-unique-without-facility.input';
import { CspInmateUpdateManyWithWhereWithoutFacilityInput } from './csp-inmate-update-many-with-where-without-facility.input';
import { CspInmateScalarWhereInput } from './csp-inmate-scalar-where.input';

@InputType()
export class CspInmateUncheckedUpdateManyWithoutFacilityNestedInput {

    @Field(() => [CspInmateCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspInmateCreateWithoutFacilityInput)
    create?: Array<CspInmateCreateWithoutFacilityInput>;

    @Field(() => [CspInmateCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspInmateCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspInmateCreateOrConnectWithoutFacilityInput>;

    @Field(() => [CspInmateUpsertWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspInmateUpsertWithWhereUniqueWithoutFacilityInput)
    upsert?: Array<CspInmateUpsertWithWhereUniqueWithoutFacilityInput>;

    @Field(() => CspInmateCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspInmateCreateManyFacilityInputEnvelope)
    createMany?: CspInmateCreateManyFacilityInputEnvelope;

    @Field(() => [CspInmateWhereUniqueInput], {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>>;

    @Field(() => [CspInmateWhereUniqueInput], {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>>;

    @Field(() => [CspInmateWhereUniqueInput], {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>>;

    @Field(() => [CspInmateWhereUniqueInput], {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>>;

    @Field(() => [CspInmateUpdateWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspInmateUpdateWithWhereUniqueWithoutFacilityInput)
    update?: Array<CspInmateUpdateWithWhereUniqueWithoutFacilityInput>;

    @Field(() => [CspInmateUpdateManyWithWhereWithoutFacilityInput], {nullable:true})
    @Type(() => CspInmateUpdateManyWithWhereWithoutFacilityInput)
    updateMany?: Array<CspInmateUpdateManyWithWhereWithoutFacilityInput>;

    @Field(() => [CspInmateScalarWhereInput], {nullable:true})
    @Type(() => CspInmateScalarWhereInput)
    deleteMany?: Array<CspInmateScalarWhereInput>;
}
