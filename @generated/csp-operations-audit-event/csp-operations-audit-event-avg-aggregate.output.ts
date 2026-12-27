import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class CspOperationsAuditEventAvgAggregate {

    @Field(() => Float, {nullable:true})
    actorUserId?: number;
}
