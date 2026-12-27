import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDisplaySessionWhereUniqueInput } from './csp-display-session-where-unique.input';
import { Type } from 'class-transformer';
import { CspDisplaySessionUpdateWithoutProfileInput } from './csp-display-session-update-without-profile.input';
import { CspDisplaySessionCreateWithoutProfileInput } from './csp-display-session-create-without-profile.input';

@InputType()
export class CspDisplaySessionUpsertWithWhereUniqueWithoutProfileInput {

    @Field(() => CspDisplaySessionWhereUniqueInput, {nullable:false})
    @Type(() => CspDisplaySessionWhereUniqueInput)
    where!: Prisma.AtLeast<CspDisplaySessionWhereUniqueInput, 'id' | 'tokenHash'>;

    @Field(() => CspDisplaySessionUpdateWithoutProfileInput, {nullable:false})
    @Type(() => CspDisplaySessionUpdateWithoutProfileInput)
    update!: CspDisplaySessionUpdateWithoutProfileInput;

    @Field(() => CspDisplaySessionCreateWithoutProfileInput, {nullable:false})
    @Type(() => CspDisplaySessionCreateWithoutProfileInput)
    create!: CspDisplaySessionCreateWithoutProfileInput;
}
