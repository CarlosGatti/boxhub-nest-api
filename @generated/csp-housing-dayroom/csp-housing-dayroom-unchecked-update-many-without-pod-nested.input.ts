import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingDayroomCreateWithoutPodInput } from './csp-housing-dayroom-create-without-pod.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomCreateOrConnectWithoutPodInput } from './csp-housing-dayroom-create-or-connect-without-pod.input';
import { CspHousingDayroomUpsertWithWhereUniqueWithoutPodInput } from './csp-housing-dayroom-upsert-with-where-unique-without-pod.input';
import { CspHousingDayroomCreateManyPodInputEnvelope } from './csp-housing-dayroom-create-many-pod-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingDayroomWhereUniqueInput } from './csp-housing-dayroom-where-unique.input';
import { CspHousingDayroomUpdateWithWhereUniqueWithoutPodInput } from './csp-housing-dayroom-update-with-where-unique-without-pod.input';
import { CspHousingDayroomUpdateManyWithWhereWithoutPodInput } from './csp-housing-dayroom-update-many-with-where-without-pod.input';
import { CspHousingDayroomScalarWhereInput } from './csp-housing-dayroom-scalar-where.input';

@InputType()
export class CspHousingDayroomUncheckedUpdateManyWithoutPodNestedInput {

    @Field(() => [CspHousingDayroomCreateWithoutPodInput], {nullable:true})
    @Type(() => CspHousingDayroomCreateWithoutPodInput)
    create?: Array<CspHousingDayroomCreateWithoutPodInput>;

    @Field(() => [CspHousingDayroomCreateOrConnectWithoutPodInput], {nullable:true})
    @Type(() => CspHousingDayroomCreateOrConnectWithoutPodInput)
    connectOrCreate?: Array<CspHousingDayroomCreateOrConnectWithoutPodInput>;

    @Field(() => [CspHousingDayroomUpsertWithWhereUniqueWithoutPodInput], {nullable:true})
    @Type(() => CspHousingDayroomUpsertWithWhereUniqueWithoutPodInput)
    upsert?: Array<CspHousingDayroomUpsertWithWhereUniqueWithoutPodInput>;

    @Field(() => CspHousingDayroomCreateManyPodInputEnvelope, {nullable:true})
    @Type(() => CspHousingDayroomCreateManyPodInputEnvelope)
    createMany?: CspHousingDayroomCreateManyPodInputEnvelope;

    @Field(() => [CspHousingDayroomWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingDayroomWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>>;

    @Field(() => [CspHousingDayroomWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingDayroomWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>>;

    @Field(() => [CspHousingDayroomWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingDayroomWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>>;

    @Field(() => [CspHousingDayroomWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingDayroomWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>>;

    @Field(() => [CspHousingDayroomUpdateWithWhereUniqueWithoutPodInput], {nullable:true})
    @Type(() => CspHousingDayroomUpdateWithWhereUniqueWithoutPodInput)
    update?: Array<CspHousingDayroomUpdateWithWhereUniqueWithoutPodInput>;

    @Field(() => [CspHousingDayroomUpdateManyWithWhereWithoutPodInput], {nullable:true})
    @Type(() => CspHousingDayroomUpdateManyWithWhereWithoutPodInput)
    updateMany?: Array<CspHousingDayroomUpdateManyWithWhereWithoutPodInput>;

    @Field(() => [CspHousingDayroomScalarWhereInput], {nullable:true})
    @Type(() => CspHousingDayroomScalarWhereInput)
    deleteMany?: Array<CspHousingDayroomScalarWhereInput>;
}
