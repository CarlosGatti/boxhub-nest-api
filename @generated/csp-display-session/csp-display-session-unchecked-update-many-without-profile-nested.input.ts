import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplaySessionCreateWithoutProfileInput } from './csp-display-session-create-without-profile.input';
import { Type } from 'class-transformer';
import { CspDisplaySessionCreateOrConnectWithoutProfileInput } from './csp-display-session-create-or-connect-without-profile.input';
import { CspDisplaySessionUpsertWithWhereUniqueWithoutProfileInput } from './csp-display-session-upsert-with-where-unique-without-profile.input';
import { CspDisplaySessionCreateManyProfileInputEnvelope } from './csp-display-session-create-many-profile-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDisplaySessionWhereUniqueInput } from './csp-display-session-where-unique.input';
import { CspDisplaySessionUpdateWithWhereUniqueWithoutProfileInput } from './csp-display-session-update-with-where-unique-without-profile.input';
import { CspDisplaySessionUpdateManyWithWhereWithoutProfileInput } from './csp-display-session-update-many-with-where-without-profile.input';
import { CspDisplaySessionScalarWhereInput } from './csp-display-session-scalar-where.input';

@InputType()
export class CspDisplaySessionUncheckedUpdateManyWithoutProfileNestedInput {

    @Field(() => [CspDisplaySessionCreateWithoutProfileInput], {nullable:true})
    @Type(() => CspDisplaySessionCreateWithoutProfileInput)
    create?: Array<CspDisplaySessionCreateWithoutProfileInput>;

    @Field(() => [CspDisplaySessionCreateOrConnectWithoutProfileInput], {nullable:true})
    @Type(() => CspDisplaySessionCreateOrConnectWithoutProfileInput)
    connectOrCreate?: Array<CspDisplaySessionCreateOrConnectWithoutProfileInput>;

    @Field(() => [CspDisplaySessionUpsertWithWhereUniqueWithoutProfileInput], {nullable:true})
    @Type(() => CspDisplaySessionUpsertWithWhereUniqueWithoutProfileInput)
    upsert?: Array<CspDisplaySessionUpsertWithWhereUniqueWithoutProfileInput>;

    @Field(() => CspDisplaySessionCreateManyProfileInputEnvelope, {nullable:true})
    @Type(() => CspDisplaySessionCreateManyProfileInputEnvelope)
    createMany?: CspDisplaySessionCreateManyProfileInputEnvelope;

    @Field(() => [CspDisplaySessionWhereUniqueInput], {nullable:true})
    @Type(() => CspDisplaySessionWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspDisplaySessionWhereUniqueInput, 'id' | 'tokenHash'>>;

    @Field(() => [CspDisplaySessionWhereUniqueInput], {nullable:true})
    @Type(() => CspDisplaySessionWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspDisplaySessionWhereUniqueInput, 'id' | 'tokenHash'>>;

    @Field(() => [CspDisplaySessionWhereUniqueInput], {nullable:true})
    @Type(() => CspDisplaySessionWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspDisplaySessionWhereUniqueInput, 'id' | 'tokenHash'>>;

    @Field(() => [CspDisplaySessionWhereUniqueInput], {nullable:true})
    @Type(() => CspDisplaySessionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspDisplaySessionWhereUniqueInput, 'id' | 'tokenHash'>>;

    @Field(() => [CspDisplaySessionUpdateWithWhereUniqueWithoutProfileInput], {nullable:true})
    @Type(() => CspDisplaySessionUpdateWithWhereUniqueWithoutProfileInput)
    update?: Array<CspDisplaySessionUpdateWithWhereUniqueWithoutProfileInput>;

    @Field(() => [CspDisplaySessionUpdateManyWithWhereWithoutProfileInput], {nullable:true})
    @Type(() => CspDisplaySessionUpdateManyWithWhereWithoutProfileInput)
    updateMany?: Array<CspDisplaySessionUpdateManyWithWhereWithoutProfileInput>;

    @Field(() => [CspDisplaySessionScalarWhereInput], {nullable:true})
    @Type(() => CspDisplaySessionScalarWhereInput)
    deleteMany?: Array<CspDisplaySessionScalarWhereInput>;
}
