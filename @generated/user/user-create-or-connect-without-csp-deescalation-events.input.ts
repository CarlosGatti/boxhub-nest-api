import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspDeescalationEventsInput } from './user-create-without-csp-deescalation-events.input';

@InputType()
export class UserCreateOrConnectWithoutCspDeescalationEventsInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspDeescalationEventsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspDeescalationEventsInput)
    create!: UserCreateWithoutCspDeescalationEventsInput;
}
