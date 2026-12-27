import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspOperationsAuditEventAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    actorUserId?: true;
}
