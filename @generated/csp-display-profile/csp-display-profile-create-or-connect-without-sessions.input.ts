import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDisplayProfileWhereUniqueInput } from './csp-display-profile-where-unique.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileCreateWithoutSessionsInput } from './csp-display-profile-create-without-sessions.input';

@InputType()
export class CspDisplayProfileCreateOrConnectWithoutSessionsInput {

    @Field(() => CspDisplayProfileWhereUniqueInput, {nullable:false})
    @Type(() => CspDisplayProfileWhereUniqueInput)
    where!: Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspDisplayProfileCreateWithoutSessionsInput, {nullable:false})
    @Type(() => CspDisplayProfileCreateWithoutSessionsInput)
    create!: CspDisplayProfileCreateWithoutSessionsInput;
}
