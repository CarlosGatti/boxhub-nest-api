import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionCreateWithoutAdministrativeAreaInput } from './csp-porter-position-create-without-administrative-area.input';
import { Type } from 'class-transformer';
import { CspPorterPositionCreateOrConnectWithoutAdministrativeAreaInput } from './csp-porter-position-create-or-connect-without-administrative-area.input';
import { CspPorterPositionUpsertWithWhereUniqueWithoutAdministrativeAreaInput } from './csp-porter-position-upsert-with-where-unique-without-administrative-area.input';
import { CspPorterPositionCreateManyAdministrativeAreaInputEnvelope } from './csp-porter-position-create-many-administrative-area-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';
import { CspPorterPositionUpdateWithWhereUniqueWithoutAdministrativeAreaInput } from './csp-porter-position-update-with-where-unique-without-administrative-area.input';
import { CspPorterPositionUpdateManyWithWhereWithoutAdministrativeAreaInput } from './csp-porter-position-update-many-with-where-without-administrative-area.input';
import { CspPorterPositionScalarWhereInput } from './csp-porter-position-scalar-where.input';

@InputType()
export class CspPorterPositionUncheckedUpdateManyWithoutAdministrativeAreaNestedInput {

    @Field(() => [CspPorterPositionCreateWithoutAdministrativeAreaInput], {nullable:true})
    @Type(() => CspPorterPositionCreateWithoutAdministrativeAreaInput)
    create?: Array<CspPorterPositionCreateWithoutAdministrativeAreaInput>;

    @Field(() => [CspPorterPositionCreateOrConnectWithoutAdministrativeAreaInput], {nullable:true})
    @Type(() => CspPorterPositionCreateOrConnectWithoutAdministrativeAreaInput)
    connectOrCreate?: Array<CspPorterPositionCreateOrConnectWithoutAdministrativeAreaInput>;

    @Field(() => [CspPorterPositionUpsertWithWhereUniqueWithoutAdministrativeAreaInput], {nullable:true})
    @Type(() => CspPorterPositionUpsertWithWhereUniqueWithoutAdministrativeAreaInput)
    upsert?: Array<CspPorterPositionUpsertWithWhereUniqueWithoutAdministrativeAreaInput>;

    @Field(() => CspPorterPositionCreateManyAdministrativeAreaInputEnvelope, {nullable:true})
    @Type(() => CspPorterPositionCreateManyAdministrativeAreaInputEnvelope)
    createMany?: CspPorterPositionCreateManyAdministrativeAreaInputEnvelope;

    @Field(() => [CspPorterPositionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterPositionWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspPorterPositionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterPositionWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspPorterPositionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterPositionWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspPorterPositionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterPositionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspPorterPositionUpdateWithWhereUniqueWithoutAdministrativeAreaInput], {nullable:true})
    @Type(() => CspPorterPositionUpdateWithWhereUniqueWithoutAdministrativeAreaInput)
    update?: Array<CspPorterPositionUpdateWithWhereUniqueWithoutAdministrativeAreaInput>;

    @Field(() => [CspPorterPositionUpdateManyWithWhereWithoutAdministrativeAreaInput], {nullable:true})
    @Type(() => CspPorterPositionUpdateManyWithWhereWithoutAdministrativeAreaInput)
    updateMany?: Array<CspPorterPositionUpdateManyWithWhereWithoutAdministrativeAreaInput>;

    @Field(() => [CspPorterPositionScalarWhereInput], {nullable:true})
    @Type(() => CspPorterPositionScalarWhereInput)
    deleteMany?: Array<CspPorterPositionScalarWhereInput>;
}
