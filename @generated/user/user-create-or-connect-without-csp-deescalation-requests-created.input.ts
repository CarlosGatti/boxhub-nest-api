import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspDeescalationRequestsCreatedInput } from './user-create-without-csp-deescalation-requests-created.input';

@InputType()
export class UserCreateOrConnectWithoutCspDeescalationRequestsCreatedInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspDeescalationRequestsCreatedInput, {nullable:false})
    @Type(() => UserCreateWithoutCspDeescalationRequestsCreatedInput)
    create!: UserCreateWithoutCspDeescalationRequestsCreatedInput;
}
