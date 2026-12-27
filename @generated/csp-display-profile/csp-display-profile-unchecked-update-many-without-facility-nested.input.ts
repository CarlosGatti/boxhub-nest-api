import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayProfileCreateWithoutFacilityInput } from './csp-display-profile-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileCreateOrConnectWithoutFacilityInput } from './csp-display-profile-create-or-connect-without-facility.input';
import { CspDisplayProfileUpsertWithWhereUniqueWithoutFacilityInput } from './csp-display-profile-upsert-with-where-unique-without-facility.input';
import { CspDisplayProfileCreateManyFacilityInputEnvelope } from './csp-display-profile-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDisplayProfileWhereUniqueInput } from './csp-display-profile-where-unique.input';
import { CspDisplayProfileUpdateWithWhereUniqueWithoutFacilityInput } from './csp-display-profile-update-with-where-unique-without-facility.input';
import { CspDisplayProfileUpdateManyWithWhereWithoutFacilityInput } from './csp-display-profile-update-many-with-where-without-facility.input';
import { CspDisplayProfileScalarWhereInput } from './csp-display-profile-scalar-where.input';

@InputType()
export class CspDisplayProfileUncheckedUpdateManyWithoutFacilityNestedInput {

    @Field(() => [CspDisplayProfileCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspDisplayProfileCreateWithoutFacilityInput)
    create?: Array<CspDisplayProfileCreateWithoutFacilityInput>;

    @Field(() => [CspDisplayProfileCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspDisplayProfileCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspDisplayProfileCreateOrConnectWithoutFacilityInput>;

    @Field(() => [CspDisplayProfileUpsertWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspDisplayProfileUpsertWithWhereUniqueWithoutFacilityInput)
    upsert?: Array<CspDisplayProfileUpsertWithWhereUniqueWithoutFacilityInput>;

    @Field(() => CspDisplayProfileCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspDisplayProfileCreateManyFacilityInputEnvelope)
    createMany?: CspDisplayProfileCreateManyFacilityInputEnvelope;

    @Field(() => [CspDisplayProfileWhereUniqueInput], {nullable:true})
    @Type(() => CspDisplayProfileWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspDisplayProfileWhereUniqueInput], {nullable:true})
    @Type(() => CspDisplayProfileWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspDisplayProfileWhereUniqueInput], {nullable:true})
    @Type(() => CspDisplayProfileWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspDisplayProfileWhereUniqueInput], {nullable:true})
    @Type(() => CspDisplayProfileWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspDisplayProfileUpdateWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspDisplayProfileUpdateWithWhereUniqueWithoutFacilityInput)
    update?: Array<CspDisplayProfileUpdateWithWhereUniqueWithoutFacilityInput>;

    @Field(() => [CspDisplayProfileUpdateManyWithWhereWithoutFacilityInput], {nullable:true})
    @Type(() => CspDisplayProfileUpdateManyWithWhereWithoutFacilityInput)
    updateMany?: Array<CspDisplayProfileUpdateManyWithWhereWithoutFacilityInput>;

    @Field(() => [CspDisplayProfileScalarWhereInput], {nullable:true})
    @Type(() => CspDisplayProfileScalarWhereInput)
    deleteMany?: Array<CspDisplayProfileScalarWhereInput>;
}
