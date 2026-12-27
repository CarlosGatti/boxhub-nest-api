import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayProfileCreateWithoutSessionsInput } from './csp-display-profile-create-without-sessions.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileCreateOrConnectWithoutSessionsInput } from './csp-display-profile-create-or-connect-without-sessions.input';
import { Prisma } from '@prisma/client';
import { CspDisplayProfileWhereUniqueInput } from './csp-display-profile-where-unique.input';

@InputType()
export class CspDisplayProfileCreateNestedOneWithoutSessionsInput {

    @Field(() => CspDisplayProfileCreateWithoutSessionsInput, {nullable:true})
    @Type(() => CspDisplayProfileCreateWithoutSessionsInput)
    create?: CspDisplayProfileCreateWithoutSessionsInput;

    @Field(() => CspDisplayProfileCreateOrConnectWithoutSessionsInput, {nullable:true})
    @Type(() => CspDisplayProfileCreateOrConnectWithoutSessionsInput)
    connectOrCreate?: CspDisplayProfileCreateOrConnectWithoutSessionsInput;

    @Field(() => CspDisplayProfileWhereUniqueInput, {nullable:true})
    @Type(() => CspDisplayProfileWhereUniqueInput)
    connect?: Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>;
}
