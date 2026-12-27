import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierCreateWithoutDayroomInput } from './csp-housing-tier-create-without-dayroom.input';
import { Type } from 'class-transformer';
import { CspHousingTierCreateOrConnectWithoutDayroomInput } from './csp-housing-tier-create-or-connect-without-dayroom.input';
import { CspHousingTierUpsertWithWhereUniqueWithoutDayroomInput } from './csp-housing-tier-upsert-with-where-unique-without-dayroom.input';
import { CspHousingTierCreateManyDayroomInputEnvelope } from './csp-housing-tier-create-many-dayroom-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingTierWhereUniqueInput } from './csp-housing-tier-where-unique.input';
import { CspHousingTierUpdateWithWhereUniqueWithoutDayroomInput } from './csp-housing-tier-update-with-where-unique-without-dayroom.input';
import { CspHousingTierUpdateManyWithWhereWithoutDayroomInput } from './csp-housing-tier-update-many-with-where-without-dayroom.input';
import { CspHousingTierScalarWhereInput } from './csp-housing-tier-scalar-where.input';

@InputType()
export class CspHousingTierUncheckedUpdateManyWithoutDayroomNestedInput {

    @Field(() => [CspHousingTierCreateWithoutDayroomInput], {nullable:true})
    @Type(() => CspHousingTierCreateWithoutDayroomInput)
    create?: Array<CspHousingTierCreateWithoutDayroomInput>;

    @Field(() => [CspHousingTierCreateOrConnectWithoutDayroomInput], {nullable:true})
    @Type(() => CspHousingTierCreateOrConnectWithoutDayroomInput)
    connectOrCreate?: Array<CspHousingTierCreateOrConnectWithoutDayroomInput>;

    @Field(() => [CspHousingTierUpsertWithWhereUniqueWithoutDayroomInput], {nullable:true})
    @Type(() => CspHousingTierUpsertWithWhereUniqueWithoutDayroomInput)
    upsert?: Array<CspHousingTierUpsertWithWhereUniqueWithoutDayroomInput>;

    @Field(() => CspHousingTierCreateManyDayroomInputEnvelope, {nullable:true})
    @Type(() => CspHousingTierCreateManyDayroomInputEnvelope)
    createMany?: CspHousingTierCreateManyDayroomInputEnvelope;

    @Field(() => [CspHousingTierWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingTierWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>>;

    @Field(() => [CspHousingTierWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingTierWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>>;

    @Field(() => [CspHousingTierWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingTierWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>>;

    @Field(() => [CspHousingTierWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingTierWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>>;

    @Field(() => [CspHousingTierUpdateWithWhereUniqueWithoutDayroomInput], {nullable:true})
    @Type(() => CspHousingTierUpdateWithWhereUniqueWithoutDayroomInput)
    update?: Array<CspHousingTierUpdateWithWhereUniqueWithoutDayroomInput>;

    @Field(() => [CspHousingTierUpdateManyWithWhereWithoutDayroomInput], {nullable:true})
    @Type(() => CspHousingTierUpdateManyWithWhereWithoutDayroomInput)
    updateMany?: Array<CspHousingTierUpdateManyWithWhereWithoutDayroomInput>;

    @Field(() => [CspHousingTierScalarWhereInput], {nullable:true})
    @Type(() => CspHousingTierScalarWhereInput)
    deleteMany?: Array<CspHousingTierScalarWhereInput>;
}
