import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplaySessionCreateWithoutProfileInput } from './csp-display-session-create-without-profile.input';
import { Type } from 'class-transformer';
import { CspDisplaySessionCreateOrConnectWithoutProfileInput } from './csp-display-session-create-or-connect-without-profile.input';
import { CspDisplaySessionCreateManyProfileInputEnvelope } from './csp-display-session-create-many-profile-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDisplaySessionWhereUniqueInput } from './csp-display-session-where-unique.input';

@InputType()
export class CspDisplaySessionUncheckedCreateNestedManyWithoutProfileInput {

    @Field(() => [CspDisplaySessionCreateWithoutProfileInput], {nullable:true})
    @Type(() => CspDisplaySessionCreateWithoutProfileInput)
    create?: Array<CspDisplaySessionCreateWithoutProfileInput>;

    @Field(() => [CspDisplaySessionCreateOrConnectWithoutProfileInput], {nullable:true})
    @Type(() => CspDisplaySessionCreateOrConnectWithoutProfileInput)
    connectOrCreate?: Array<CspDisplaySessionCreateOrConnectWithoutProfileInput>;

    @Field(() => CspDisplaySessionCreateManyProfileInputEnvelope, {nullable:true})
    @Type(() => CspDisplaySessionCreateManyProfileInputEnvelope)
    createMany?: CspDisplaySessionCreateManyProfileInputEnvelope;

    @Field(() => [CspDisplaySessionWhereUniqueInput], {nullable:true})
    @Type(() => CspDisplaySessionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspDisplaySessionWhereUniqueInput, 'id' | 'tokenHash'>>;
}
