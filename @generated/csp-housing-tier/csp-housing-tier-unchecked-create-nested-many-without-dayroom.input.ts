import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierCreateWithoutDayroomInput } from './csp-housing-tier-create-without-dayroom.input';
import { Type } from 'class-transformer';
import { CspHousingTierCreateOrConnectWithoutDayroomInput } from './csp-housing-tier-create-or-connect-without-dayroom.input';
import { CspHousingTierCreateManyDayroomInputEnvelope } from './csp-housing-tier-create-many-dayroom-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingTierWhereUniqueInput } from './csp-housing-tier-where-unique.input';

@InputType()
export class CspHousingTierUncheckedCreateNestedManyWithoutDayroomInput {

    @Field(() => [CspHousingTierCreateWithoutDayroomInput], {nullable:true})
    @Type(() => CspHousingTierCreateWithoutDayroomInput)
    create?: Array<CspHousingTierCreateWithoutDayroomInput>;

    @Field(() => [CspHousingTierCreateOrConnectWithoutDayroomInput], {nullable:true})
    @Type(() => CspHousingTierCreateOrConnectWithoutDayroomInput)
    connectOrCreate?: Array<CspHousingTierCreateOrConnectWithoutDayroomInput>;

    @Field(() => CspHousingTierCreateManyDayroomInputEnvelope, {nullable:true})
    @Type(() => CspHousingTierCreateManyDayroomInputEnvelope)
    createMany?: CspHousingTierCreateManyDayroomInputEnvelope;

    @Field(() => [CspHousingTierWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingTierWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>>;
}
